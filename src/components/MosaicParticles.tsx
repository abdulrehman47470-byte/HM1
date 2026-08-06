/**
 * Ambient three.js depth layer for the hero: a small point cloud of "tile"
 * fragments that mirror the frame-sequence story — scattered at scroll-top,
 * drifting into a loose mosaic-shaped cluster as the visitor scrolls through
 * the hero. Sits above the frame canvas, alpha-composited (not additive) —
 * this hero's background is light, so additive/screen blending just washes
 * every particle toward white instead of showing its brand color.
 *
 * Perf posture matches the frame-sequence canvas next to it: same
 * IntersectionObserver play/pause, same tab-visibility pause, DPR capped at
 * 1.5 (points don't benefit from higher), and a single Points draw call for
 * the whole cloud (cheap regardless of count at this scale). Skipped
 * entirely under prefers-reduced-motion.
 *
 * Scroll progress comes in via `progressRef` rather than this component
 * running its own ScrollTrigger — it shares the single pinned ScrollTrigger
 * that MosaicScrollHero owns, so this layer and the frame-sequence canvas
 * can never drift out of sync with each other.
 */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PARTICLE_COUNT = 90;

// three.js treats vertex-color buffers as linear input and gamma-encodes on
// output (ColorManagement is on by default since r150). Feeding it the raw
// sRGB brand hex directly makes every particle render darker/duller than the
// actual brand color — convertSRGBToLinear() is what gets the true bright
// hex back on screen.
const PALETTE = [0x4e3b78, 0xe3721e, 0x6e7f3c] // purple, orange, green
  .map((hex) => new THREE.Color(hex).convertSRGBToLinear());

export default function MosaicParticles({
  containerRef,
  progressRef,
  className,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  progressRef: React.RefObject<number>;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (prefersReducedMotion || !canvas || !container) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 6;

    // Scattered start positions vs. a loose settled cluster (mirrors the
    // frame sequence's "tiles drift together" narrative).
    const scatter = new Float32Array(PARTICLE_COUNT * 3);
    const settled = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      scatter[i3] = (Math.random() - 0.5) * 10;
      scatter[i3 + 1] = (Math.random() - 0.5) * 7;
      scatter[i3 + 2] = (Math.random() - 0.5) * 4;

      // Settled cluster: a loose disc right-of-center, echoing where the
      // finished mosaic mark lands in the frame sequence.
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 2.2;
      settled[i3] = 1.4 + Math.cos(angle) * radius;
      settled[i3 + 1] = Math.sin(angle) * radius * 0.7;
      settled[i3 + 2] = (Math.random() - 0.5) * 1.5;

      const c = PALETTE[i % PALETTE.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const positions = new Float32Array(scatter);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.NormalBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let progressCurrent = 0;
    const posAttr = geometry.attributes.position as THREE.BufferAttribute;

    const renderFrame = () => {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;
        posAttr.array[i3] = scatter[i3] + (settled[i3] - scatter[i3]) * progressCurrent;
        posAttr.array[i3 + 1] = scatter[i3 + 1] + (settled[i3 + 1] - scatter[i3 + 1]) * progressCurrent;
        posAttr.array[i3 + 2] = scatter[i3 + 2] + (settled[i3 + 2] - scatter[i3 + 2]) * progressCurrent;
      }
      posAttr.needsUpdate = true;
      points.rotation.y = progressCurrent * 0.6;
      renderer.render(scene, camera);
    };

    // Sized off the canvas's own parent box (the visual zone), not the outer
    // scroll-trigger container — that container spans the whole pin+scrub
    // distance (well over a screen tall while pinned), so sizing the renderer
    // off it would badly mismatch the canvas's actual on-screen box, which is
    // set by CSS relative to its immediate parent.
    const visualBox = canvas.parentElement!;
    let lastWidth = -1;
    let lastHeight = -1;
    const resize = () => {
      const w = visualBox.clientWidth;
      const h = visualBox.clientHeight;
      // Same guard as the frame-sequence canvas: skip no-op resizes (e.g.
      // the transient reflow when GSAP's pin releases at the end of the
      // scrub) and re-render immediately rather than waiting a tick, so
      // this layer can't contribute its own blank flash alongside it.
      if (w === lastWidth && h === lastHeight) return;
      lastWidth = w;
      lastHeight = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderFrame();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(visualBox);

    let rafId = 0;
    let running = false;

    const tick = () => {
      progressCurrent += (progressRef.current - progressCurrent) * 0.08;
      renderFrame();
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(rafId);
    };

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      rootMargin: '200px 0px',
    });
    io.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else if (container.getBoundingClientRect().bottom > 0) start();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [containerRef, progressRef]);

  return (
    <canvas ref={canvasRef} className={className} aria-hidden="true" />
  );
}
