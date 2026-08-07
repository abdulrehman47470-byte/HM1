/**
 * Scroll-scrubbed frame-sequence hero for The Human Mosaic.
 * Same canvas + GSAP ScrollTrigger technique as the original roofing
 * hero (see src/sections/HeroSection.tsx) — a tall scroll container with a
 * sticky canvas that steps through preloaded frames as the user scrolls,
 * lerp-smoothed for a cinematic feel, with a subtle mouse-driven 3D tilt.
 * Frames: public/frames/mosaic/ezgif-frame-001.jpg … 040.jpg (40 frames,
 * 1920x1080 Full HD, ~3.8MB total) — scattered tiles drifting together into
 * the finished mosaic mark as you scroll.
 *
 * Perf: nothing here blocks first paint. The hero text, blobs and canvas
 * all render immediately; frame 1 is fetched with high priority so the
 * canvas has something to draw within a frame or two, and the remaining
 * frames stream in in the background — there is no full-screen loading
 * gate. The scroll-scrubber degrades gracefully to whatever frame is
 * already loaded (see the `complete` check in the render loop below).
 */
import { useEffect, useRef, Suspense, lazy } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion, type Variants } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WAITLIST_PATH } from '@/const';

// lottie-web (used only for this badge's looping twinkle) is a sizeable
// library for one decorative icon — code-split it so it downloads after
// the hero's first paint instead of blocking it. The static Sparkles glyph
// below renders instantly in its place until the real one is ready.
const SparkleBadge = lazy(() => import('@/components/SparkleBadge'));

gsap.registerPlugin(ScrollTrigger);

const heroStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const heroItem: Variants = {
  hidden: { y: 24, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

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
  const particleProgressRef = useRef(0);

  // 1. Kick off loading every frame in the background — nothing waits on this.
  // Frame 1 gets loading="eager"/fetchPriority="high" so it lands first.
  useEffect(() => {
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      if (i === 0) {
        img.fetchPriority = 'high';
        img.loading = 'eager';
      } else {
        img.fetchPriority = 'low';
      }
      img.decoding = 'async';
      img.src = frameSrc(i);
      imagesRef.current[i] = img;
    }
  }, []);

  // 2. Canvas render loop — only runs while the hero is actually on screen
  // and the tab is visible. A frame-sequence animation has no business
  // burning a 60fps RAF loop while the visitor is reading the FAQ page or
  // has the tab backgrounded — that's what was dragging the rest of the
  // site down. DPR is capped at 2 (a 3x canvas buys nothing visible here
  // and triples fill cost), and image smoothing is 'medium' instead of
  // 'high', which is meaningfully cheaper per redraw during fast scroll.
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const FILTER = 'saturate(1.4) brightness(1.1) contrast(1.05)';

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    // The source frames read a touch flat/dull at native levels — a
    // saturation + brightness lift makes the tile colors pop without
    // blowing out to white. Cheap: applied once per draw call, not per
    // RAF tick.
    ctx.filter = FILTER;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    let lastIdx = -1;
    let lastWidth = -1;
    let lastHeight = -1;
    let running = false;
    // Set once per resize (matches Tailwind's `md` breakpoint), not
    // recomputed per frame — the right-shift is a desktop-only nudge to
    // clear the left-aligned text column; on mobile the animation has its
    // own dedicated box above the text (nothing to dodge), so it stays
    // dead-centered there.
    let isDesktop = false;

    const draw = (force = false) => {
      // Snappier tracking (0.15 vs the original 0.1) so the visual doesn't
      // feel like it's dragging a beat behind the scroll position.
      currentFrameRef.current = lerp(currentFrameRef.current, targetFrameRef.current, 0.15);
      const idx = Math.round(currentFrameRef.current);
      if (idx === lastIdx && !force) return;

      const img = imagesRef.current[Math.min(idx, TOTAL_FRAMES - 1)];
      const pw = canvas.width;
      const ph = canvas.height;

      if (img?.complete && img.naturalWidth > 0) {
        const scale = Math.max(pw / img.naturalWidth, ph / img.naturalHeight);
        const sw = img.naturalWidth * scale;
        const sh = img.naturalHeight * scale;
        // Nudge the mosaic mark right of dead-center on desktop — "cover"
        // scaling always has some horizontal overflow room (sw > pw) there;
        // shift into it, clamped so we never run out and reveal a gap.
        let rightShift = 0;
        if (isDesktop) {
          const maxRightShift = Math.max(0, (sw - pw) / 2);
          rightShift = Math.min(pw * 0.08, maxRightShift);
        }
        ctx.clearRect(0, 0, pw, ph);
        ctx.drawImage(img, (pw - sw) / 2 + rightShift, (ph - sh) / 2, sw, sh);
        lastIdx = idx;
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const parent = canvas.parentElement!;
      const w = Math.floor(parent.clientWidth * dpr);
      const h = Math.floor(parent.clientHeight * dpr);
      isDesktop = parent.clientWidth >= 768;
      // GSAP's pin release (end of the scrub) causes a transient reflow that
      // can fire this observer even when the box's actual pixel size hasn't
      // changed. Reassigning canvas.width/height clears the canvas outright,
      // so skip it unless the size genuinely changed — this is what was
      // producing the blank "blink" right as the animation finished.
      if (w === lastWidth && h === lastHeight) return;
      lastWidth = w;
      lastHeight = h;

      canvas.width = w;
      canvas.height = h;
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `${parent.clientHeight}px`;
      // Resizing the canvas resets all context state, so re-apply it.
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.filter = FILTER;
      // Redraw immediately, synchronously, in the same task that resized —
      // waiting for the next rAF tick is exactly the gap that blinked.
      draw(true);
    };

    const tick = () => {
      draw();
      rafIdRef.current = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      rafIdRef.current = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(rafIdRef.current);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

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
    };
  }, []);

  // 3. Scroll-driven frame sequencing. Pinned via ScrollTrigger's own `pin`
  // rather than CSS `position: sticky` — sticky relies on the browser
  // recalculating its offset against native scroll, and that recalculation
  // can fall out of sync with Lenis's interpolated scroll position,
  // especially across a direction change (scroll down through the hero,
  // then back up), which reads as "the animation doesn't play on the way
  // down." GSAP's pin computes the pinned position itself in the same tick
  // it computes scroll progress, so there's no second system to desync from.
  // `pinSpacing` (default true) inserts the extra scroll room GSAP needs;
  // the container no longer needs a manually-set height for that.
  //
  // This same ScrollTrigger is the single source of truth for progress —
  // the three.js particle layer reads `particleProgressRef` instead of
  // running its own ScrollTrigger, so the two layers can't drift apart.
  useEffect(() => {
    if (!containerRef.current || !stickyRef.current) return;

    // `end` is a function, not a fixed pixel number — ScrollTrigger
    // re-evaluates function-valued start/end on every refresh (which it
    // already runs on window resize), so rotating a phone or resizing the
    // browser recalculates the scrub distance against the *current*
    // viewport instead of the one at first mount.
    const scrubDistance = () => TOTAL_FRAMES * Math.max(16, window.innerHeight * 0.03);

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: () => `+=${scrubDistance()}`,
      pin: stickyRef.current,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        targetFrameRef.current = self.progress * (TOTAL_FRAMES - 1);
        particleProgressRef.current = self.progress;
      },
    });

    return () => st.kill();
  }, []);

  // 4. Subtle 3D tilt on mouse move — rAF-throttled. Raw mousemove events can
  // fire hundreds of times a second; spawning a new GSAP tween on every one
  // of them (the original approach) is a classic source of input jank. This
  // now only ever queues at most one tween update per animation frame.
  useEffect(() => {
    const sticky = stickyRef.current;
    const canvas = canvasRef.current;
    if (!sticky || !canvas) return;

    let queued = false;
    let nx = 0;
    let ny = 0;

    const applyTilt = () => {
      queued = false;
      gsap.to(canvas, { rotateY: nx * 1.5, rotateX: -ny * 1.5, duration: 1.4, ease: 'power2.out' });
    };

    const onMove = (e: MouseEvent) => {
      const r = sticky.getBoundingClientRect();
      nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!queued) {
        queued = true;
        requestAnimationFrame(applyTilt);
      }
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

  return (
    <div ref={containerRef} className="relative w-full" style={{ minHeight: '100vh' }}>
      <div
        ref={stickyRef}
        className="relative w-full h-screen overflow-hidden bg-mosaic-cream flex flex-col md:block"
        style={{ perspective: '1400px' }}
      >
        {/* Visual zone — the animation. On mobile this is its own box occupying
            the top ~56% of the screen, so the text below never overlaps it (no
            scrim needed — there's simply nothing to fade). On desktop it goes
            back to a full-bleed absolute layer behind the text, which is what
            the horizontal directional wash below is designed for. */}
        <div className="relative w-full h-[56vh] shrink-0 overflow-hidden md:absolute md:inset-0 md:h-auto md:shrink">
          {/* Ambient brand blobs, sit under the canvas */}
          <div className="mosaic-blob w-[420px] h-[420px] bg-mosaic-purple -top-32 -left-32 z-0" />
          <div className="mosaic-blob w-[380px] h-[380px] bg-mosaic-orange top-10 -right-24 z-0" />

          {/* Canvas — scroll-scrubbed frame sequence of the mosaic mark exploding & reforming */}
          <canvas ref={canvasRef} className="absolute inset-0 z-[1]" style={{ willChange: 'transform' }} />

          {/* Directional wash (desktop/tablet only) — softens the left column
              behind the text for legibility while leaving the centre/right fully
              clear, so the frame-sequence animation reads unobstructed. Not
              needed on mobile since the visual zone above has no text over it
              at all. */}
          <div
            className="absolute inset-0 pointer-events-none z-[2] hidden md:block"
            style={{
              background: [
                'linear-gradient(to right, rgba(251,247,241,0.97) 0%, rgba(251,247,241,0.78) 22%, rgba(251,247,241,0.18) 46%, transparent 60%)',
                'linear-gradient(to top, rgba(251,247,241,0.45) 0%, transparent 20%)',
              ].join(', '),
            }}
          />
        </div>

        {/* Hero content. On mobile this is a plain in-flow block *below* the
            visual zone — solid background, zero overlap with the animation, so
            both are fully visible at once instead of competing for the same
            space. On desktop it reverts to the original absolute overlay,
            left-aligned over the full-bleed animation. Entrance + hover/tap
            micro-interactions run on Framer Motion; the frame-sequence and
            particle depth layer stay on GSAP/three, which is what they're
            actually suited for. */}
        <motion.div
          ref={contentRef}
          className="relative z-20 flex-1 flex items-start md:absolute md:inset-0 md:h-full md:flex md:items-center bg-mosaic-cream md:bg-transparent px-6 sm:px-10 lg:px-16 xl:px-20 pt-8 md:pt-0"
          variants={heroStagger}
          initial="hidden"
          animate="show"
        >
          <div className="max-w-md lg:max-w-lg text-left">
            <motion.div variants={heroItem} className="flex items-center gap-3 mb-3 md:mb-6">
              <span className="block w-8 h-px bg-mosaic-orange flex-shrink-0" />
              <span className="inline-flex items-center gap-2 bg-white/80 border border-mosaic-purple/10 rounded-full px-4 py-1.5">
                <Suspense fallback={<Sparkles className="w-4 h-4 text-mosaic-purple" />}>
                  <SparkleBadge className="w-4 h-4" />
                </Suspense>
                <span className="text-xs font-semibold text-mosaic-purple tracking-wide uppercase">
                  Now accepting founding members
                </span>
              </span>
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="font-display text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-semibold text-mosaic-purple leading-[1.08] mb-3 md:mb-5"
            >
              Where every mind belongs.
              <br />
              <span className="mosaic-gradient-text">Every piece matters.</span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="text-mosaic-charcoal/70 text-sm md:text-lg mb-5 md:mb-8 leading-relaxed max-w-md"
            >
              The Human Mosaic is a community initiative built to bring people together — supporting
              families, creating opportunity, and celebrating the connection and diversity that make us
              stronger as a whole.
            </motion.p>

            <motion.div variants={heroItem} className="flex flex-col sm:flex-row gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to={WAITLIST_PATH}
                  className="inline-flex items-center justify-center gap-2 bg-mosaic-purple hover:bg-mosaic-purple-dark text-white px-8 py-4 rounded-full font-display text-base font-semibold tracking-wide transition-colors duration-300"
                >
                  Join the Waitlist
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/founding-members"
                  className="inline-flex items-center justify-center gap-2 border border-mosaic-purple/20 text-mosaic-purple hover:bg-mosaic-purple/5 px-8 py-4 rounded-full font-display text-base font-semibold tracking-wide transition-colors duration-300"
                >
                  Become a Founding Member
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll cue — desktop only. It's positioned for the narrow left-aligned
            text column there; on mobile the text is now full-width below the
            animation (see the content block above), so this would just crowd
            the paragraph instead of sitting in open space. */}
        <div className="hidden md:flex absolute bottom-8 right-8 lg:right-14 z-20 flex-col items-center gap-2">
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
