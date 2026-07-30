/**
 * Scroll-scrubbed frame-sequence hero for The Human Mosaic.
 * Same canvas + GSAP ScrollTrigger technique as the original roofing
 * hero (see src/sections/HeroSection.tsx) — a tall scroll container with a
 * sticky canvas that steps through preloaded frames as the user scrolls,
 * lerp-smoothed for a cinematic feel, with a subtle mouse-driven 3D tilt.
 * Frames: public/frames/mosaic/ezgif-frame-001.jpg … 040.jpg (40 frames) —
 * scattered tiles drifting together into the finished mosaic mark as you scroll.
 */
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WAITLIST_PATH } from '@/const';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 40;

function frameSrc(i: number) {
  return `/frames/mosaic/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`;
}

export default function MosaicScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const rafIdRef = useRef(0);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // 1. Preload all frames
  useEffect(() => {
    let done = 0;
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = frameSrc(i);
      const onDone = () => {
        done++;
        setLoadProgress(Math.round((done / TOTAL_FRAMES) * 100));
        if (done === TOTAL_FRAMES) setIsReady(true);
      };
      img.onload = onDone;
      img.onerror = onDone;
      imagesRef.current[i] = img;
    }
  }, []);

  // 2. Canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const parent = canvas.parentElement!;
      canvas.width = Math.floor(parent.clientWidth * dpr);
      canvas.height = Math.floor(parent.clientHeight * dpr);
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `${parent.clientHeight}px`;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    let lastIdx = -1;

    const tick = () => {
      currentFrameRef.current = lerp(currentFrameRef.current, targetFrameRef.current, 0.1);
      const idx = Math.round(currentFrameRef.current);

      if (idx !== lastIdx) {
        const img = imagesRef.current[Math.min(idx, TOTAL_FRAMES - 1)];
        const pw = canvas.width;
        const ph = canvas.height;

        if (img?.complete && img.naturalWidth > 0) {
          const scale = Math.max(pw / img.naturalWidth, ph / img.naturalHeight);
          const sw = img.naturalWidth * scale;
          const sh = img.naturalHeight * scale;
          ctx.clearRect(0, 0, pw, ph);
          ctx.drawImage(img, (pw - sw) / 2, (ph - sh) / 2, sw, sh);
          lastIdx = idx;
        }
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafIdRef.current);
      ro.disconnect();
    };
  }, []);

  // 3. Scroll-driven frame sequencing
  useEffect(() => {
    if (!isReady || !containerRef.current) return;

    const vh = window.innerHeight;
    const scrollPerFrame = Math.max(16, vh * 0.03);
    const totalHeight = vh + TOTAL_FRAMES * scrollPerFrame;
    containerRef.current.style.height = `${totalHeight}px`;

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        targetFrameRef.current = self.progress * (TOTAL_FRAMES - 1);
      },
    });

    return () => st.kill();
  }, [isReady]);

  // 4. Subtle 3D tilt on mouse move
  useEffect(() => {
    const sticky = stickyRef.current;
    const canvas = canvasRef.current;
    if (!sticky || !canvas) return;

    const onMove = (e: MouseEvent) => {
      const r = sticky.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      gsap.to(canvas, { rotateY: nx * 1.5, rotateX: -ny * 1.5, duration: 1.4, ease: 'power2.out' });
    };
    const onLeave = () => {
      gsap.to(canvas, { rotateY: 0, rotateX: 0, duration: 1.8, ease: 'power3.out' });
    };

    sticky.addEventListener('mousemove', onMove, { passive: true });
    sticky.addEventListener('mouseleave', onLeave);
    return () => {
      sticky.removeEventListener('mousemove', onMove);
      sticky.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // 5. Staggered entrance for the hero text on mount
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const els = content.querySelectorAll('.hero-in');
    gsap.fromTo(
      els,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: '100vh' }}>
      <div
        ref={stickyRef}
        className="sticky top-0 w-full h-screen overflow-hidden bg-mosaic-cream"
        style={{ perspective: '1400px' }}
      >
        {/* Ambient brand blobs, sit under the canvas */}
        <div className="mosaic-blob w-[420px] h-[420px] bg-mosaic-purple -top-32 -left-32 z-0" />
        <div className="mosaic-blob w-[380px] h-[380px] bg-mosaic-orange top-10 -right-24 z-0" />

        {/* Canvas — scroll-scrubbed frame sequence of the mosaic mark exploding & reforming */}
        <canvas ref={canvasRef} className="absolute inset-0 z-[1]" style={{ willChange: 'transform' }} />

        {/* Directional wash — softens the left column behind the text for legibility while
            leaving the centre/right fully clear, so the frame-sequence animation reads
            unobstructed (same logic as the original roofing hero's left-darken gradient). */}
        <div
          className="absolute inset-0 pointer-events-none z-[2]"
          style={{
            background: [
              'linear-gradient(to right, rgba(251,247,241,0.97) 0%, rgba(251,247,241,0.78) 22%, rgba(251,247,241,0.18) 46%, transparent 60%)',
              'linear-gradient(to top, rgba(251,247,241,0.45) 0%, transparent 20%)',
            ].join(', '),
          }}
        />

        {/* Loading screen */}
        {!isReady && (
          <div className="absolute inset-0 z-50 bg-mosaic-cream flex flex-col items-center justify-center gap-5">
            <div className="text-mosaic-purple/50 font-display font-bold uppercase tracking-[0.5em] text-[9px]">
              Assembling the Mosaic
            </div>
            <div className="w-40 h-px bg-mosaic-purple/10 relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-mosaic-orange transition-all duration-200"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <div className="text-mosaic-purple/30 font-mono text-[9px]">{loadProgress} / 100</div>
          </div>
        )}

        {/* Hero content — left-aligned so the frame-sequence animation stays fully
            visible on the centre/right, same placement logic as the original hero. */}
        <div ref={contentRef} className="relative z-20 h-full flex items-center px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="max-w-md lg:max-w-lg text-left">
            <div className="hero-in flex items-center gap-3 mb-6">
              <span className="block w-8 h-px bg-mosaic-orange flex-shrink-0" />
              <span className="inline-flex items-center gap-2 bg-white/80 border border-mosaic-purple/10 rounded-full px-4 py-1.5">
                <Sparkles className="w-3.5 h-3.5 text-mosaic-orange" />
                <span className="text-xs font-semibold text-mosaic-purple tracking-wide uppercase">
                  Now accepting founding members
                </span>
              </span>
            </div>

            <h1 className="hero-in font-display text-4xl md:text-5xl xl:text-6xl font-semibold text-mosaic-purple leading-[1.08] mb-5">
              Where every mind belongs.
              <br />
              <span className="mosaic-gradient-text">Every piece matters.</span>
            </h1>

            <p className="hero-in text-mosaic-charcoal/70 text-base md:text-lg mb-8 leading-relaxed max-w-md">
              The Human Mosaic is a community initiative built to bring people together — supporting
              families, creating opportunity, and celebrating the connection and diversity that make us
              stronger as a whole.
            </p>

            <div className="hero-in flex flex-col sm:flex-row gap-4">
              <Link
                to={WAITLIST_PATH}
                className="inline-flex items-center justify-center gap-2 bg-mosaic-purple hover:bg-mosaic-purple-dark text-white px-8 py-4 rounded-full font-display text-base font-semibold tracking-wide transition-all duration-300 hover:scale-105"
              >
                Join the Waitlist
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/founding-members"
                className="inline-flex items-center justify-center gap-2 border border-mosaic-purple/20 text-mosaic-purple hover:bg-mosaic-purple/5 px-8 py-4 rounded-full font-display text-base font-semibold tracking-wide transition-all duration-300"
              >
                Become a Founding Member
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll cue — kept on the right, clear of the left-aligned text column */}
        <div className="absolute bottom-8 right-8 lg:right-14 z-20 flex flex-col items-center gap-2">
          <span
            className="text-mosaic-purple/30 uppercase tracking-[0.35em] text-[8px]"
            style={{ writingMode: 'vertical-rl' }}
          >
            Scroll
          </span>
          <div className="w-px h-9 bg-mosaic-purple/15 relative overflow-hidden">
            <span className="scroll-cue-line absolute inset-x-0 top-0 bg-mosaic-orange/60" style={{ height: '35%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
