/**
 * Hero for The Human Mosaic.
 *
 * Desktop (lg+): a scroll-scrubbed canvas frame-sequence — 36 sharp 720p
 * jpg stills (public/frames/mosaic/frame-001.jpg … 036.jpg, ~3.5MB total)
 * of the mosaic mark assembling from scattered tiles, stepped through as
 * the user scrolls a pinned section. This is the same technique the very
 * first version of this hero used, but redone properly: frames are 720p
 * (not upscaled 960x540 stills, which is what made the original read as
 * blurry) and color-graded for vibrancy. Using still images instead of a
 * video sidesteps the whole class of problems a scrubbed video has —
 * seeking a compressed video stream depends on network buffering and
 * per-seek decode time, either of which can visibly stall ("hang") the
 * scrub on a slow connection or loaded machine. A jpg frame decodes once,
 * fully, the moment it arrives; there's nothing left to stall on. The
 * render loop only runs while the hero is on screen and the tab is
 * visible, and DPR is capped, so it never burns idle CPU elsewhere on
 * the page.
 *
 * Mobile/tablet (<lg): a single static image, prominent in its own card,
 * with the copy in normal document flow underneath — no canvas, no scroll
 * pinning, nothing that can be anything but instant.
 */
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WAITLIST_PATH } from '@/const';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 36;
const LG_QUERY = '(min-width: 1024px)';

function frameSrc(i: number) {
  return `/frames/mosaic/frame-${String(i + 1).padStart(3, '0')}.jpg`;
}

function HeroCopy({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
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
  );
}

export default function MosaicScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mobileContentRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const rafIdRef = useRef(0);

  const [reduceMotion, setReduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(LG_QUERY).matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia(LG_QUERY);
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // 1. Preload every frame in the background (desktop only) — small jpgs,
  // nothing here blocks first paint. Frame 1 is fetched with high priority
  // so the canvas has something to draw within a frame or two.
  useEffect(() => {
    if (!isDesktop) return;
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.fetchPriority = i === 0 ? 'high' : 'low';
      img.decoding = 'async';
      img.src = frameSrc(i);
      imagesRef.current[i] = img;
    }
  }, [isDesktop]);

  // 2. Canvas render loop — only runs while the hero is on screen and the
  // tab is visible. DPR is capped at 2 so a 3x+ display doesn't triple the
  // per-frame fill cost for no visible benefit.
  useEffect(() => {
    if (!isDesktop) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'medium';

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const parent = canvas.parentElement!;
      canvas.width = Math.floor(parent.clientWidth * dpr);
      canvas.height = Math.floor(parent.clientHeight * dpr);
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `${parent.clientHeight}px`;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'medium';
      lastIdx = -1;
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    let lastIdx = -1;
    let running = false;

    const draw = () => {
      currentFrameRef.current = lerp(currentFrameRef.current, targetFrameRef.current, 0.18);
      const idx = Math.round(currentFrameRef.current);
      if (idx === lastIdx) return;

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
  }, [isDesktop]);

  // 3. Scroll-driven frame sequencing.
  useEffect(() => {
    if (!isDesktop || reduceMotion || !containerRef.current) return;

    const vh = window.innerHeight;
    const scrollPerFrame = Math.max(14, vh * 0.026);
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
  }, [isDesktop, reduceMotion]);

  // If motion is reduced, just show the final frame — no pinned scroll space.
  useEffect(() => {
    if (!reduceMotion) return;
    targetFrameRef.current = TOTAL_FRAMES - 1;
    currentFrameRef.current = TOTAL_FRAMES - 1;
  }, [reduceMotion]);

  // 4. Subtle 3D tilt on mouse move — rAF-throttled.
  useEffect(() => {
    if (!isDesktop || reduceMotion) return;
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
  }, [isDesktop, reduceMotion]);

  // 5. Staggered entrance for whichever hero copy is currently mounted.
  useEffect(() => {
    const content = isDesktop ? contentRef.current : mobileContentRef.current;
    if (!content) return;
    const els = content.querySelectorAll('.hero-in');
    const tween = gsap.fromTo(
      els,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.2 }
    );
    return () => {
      tween.kill();
    };
  }, [isDesktop]);

  return (
    <>
      {/* ── Desktop / large screens: pinned, full-bleed canvas scroll-scrub ── */}
      <div ref={containerRef} className="relative w-full hidden lg:block" style={{ height: '100vh' }}>
        <div
          ref={stickyRef}
          className="sticky top-0 w-full h-screen overflow-hidden bg-mosaic-cream"
          style={{ perspective: '1400px' }}
        >
          <div className="mosaic-blob w-[420px] h-[420px] bg-mosaic-purple -top-32 -left-32 z-0" />
          <div className="mosaic-blob w-[380px] h-[380px] bg-mosaic-orange top-10 -right-24 z-0" />

          {isDesktop && (
            <canvas
              ref={canvasRef}
              className="absolute inset-0 z-[1]"
              style={{ willChange: 'transform' }}
              aria-label="The Human Mosaic brand mark assembling from scattered mosaic tiles"
            />
          )}

          <div
            className="absolute inset-0 pointer-events-none z-[2]"
            style={{
              background: [
                'linear-gradient(to right, rgba(251,247,241,0.97) 0%, rgba(251,247,241,0.78) 22%, rgba(251,247,241,0.18) 46%, transparent 60%)',
                'linear-gradient(to top, rgba(251,247,241,0.45) 0%, transparent 20%)',
              ].join(', '),
            }}
          />

          <div ref={contentRef} className="relative z-20 h-full flex items-center px-16 xl:px-20">
            <HeroCopy className="max-w-md lg:max-w-lg text-left" />
          </div>

          <div className="absolute bottom-8 right-14 z-20 flex flex-col items-center gap-2">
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

      {/* ── Mobile / tablet: compact hero, static image card, text underneath ── */}
      <section className="lg:hidden relative w-full pt-32 pb-16 px-6 sm:px-10 overflow-hidden bg-mosaic-cream">
        <div className="mosaic-blob w-[300px] h-[300px] bg-mosaic-purple -top-20 -left-20 z-0" />
        <div className="mosaic-blob w-[260px] h-[260px] bg-mosaic-orange top-0 -right-16 z-0" />

        <div ref={mobileContentRef} className="relative z-10 max-w-lg mx-auto text-center">
          <div className="hero-in relative aspect-square w-full max-w-[380px] mx-auto rounded-[2rem] overflow-hidden shadow-xl shadow-mosaic-purple/10 mb-8">
            <img
              src="/images/mosaic-hero.jpg"
              alt="The Human Mosaic brand mark — a circular mosaic of orange, purple, and green tiles"
              width={1920}
              height={1080}
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          <div className="hero-in inline-flex items-center gap-2 bg-white/80 border border-mosaic-purple/10 rounded-full px-4 py-1.5 mb-5">
            <Sparkles className="w-3.5 h-3.5 text-mosaic-orange" />
            <span className="text-xs font-semibold text-mosaic-purple tracking-wide uppercase">
              Now accepting founding members
            </span>
          </div>

          <h1 className="hero-in font-display text-3xl sm:text-4xl font-semibold text-mosaic-purple leading-[1.1] mb-4">
            Where every mind belongs.
            <br />
            <span className="mosaic-gradient-text">Every piece matters.</span>
          </h1>

          <p className="hero-in text-mosaic-charcoal/70 text-base mb-8 leading-relaxed">
            The Human Mosaic is a community initiative built to bring people together — supporting
            families, creating opportunity, and celebrating the connection and diversity that make us
            stronger as a whole.
          </p>

          <div className="hero-in flex flex-col gap-3">
            <Link
              to={WAITLIST_PATH}
              className="inline-flex items-center justify-center gap-2 bg-mosaic-purple hover:bg-mosaic-purple-dark text-white px-8 py-4 rounded-full font-display text-base font-semibold tracking-wide transition-all duration-300"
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
      </section>
    </>
  );
}
