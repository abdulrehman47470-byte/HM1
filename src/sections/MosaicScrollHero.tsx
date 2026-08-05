/**
 * Hero for The Human Mosaic — two deliberately different layouts, not one
 * layout squeezed to fit both:
 *
 * Desktop (lg+): a tall scroll container with a sticky stage. GSAP
 * ScrollTrigger scrubs the playhead of a Full HD (1920x1080) video of the
 * mosaic mark assembling from scattered tiles, full-bleed behind left-aligned
 * text. Seeks are gated on the video's own `seeked` event (see the scrub
 * effect below) so a fast scroll can never pile up more than one in-flight
 * seek — that pileup is what causes a scrubbed video to visibly stall or lag
 * behind the scrollbar. The source is encoded with a keyframe every 4 frames
 * so every seek lands on/near a keyframe and decodes instantly.
 *
 * Mobile/tablet (<lg): there's no room for text beside a full-bleed video,
 * and overlaying them either hides the text or mutes the video under a scrim
 * — so instead the video plays as its own prominent, contained, looping card
 * (full quality, no scrim) with the text in normal document flow underneath.
 * Nothing is pinned, so there's no long empty scroll before the page
 * continues. It uses a smaller (960x540) file with standard long-GOP
 * compression, since it never seeks — just a light, smooth, looping decode.
 *
 * Assets: public/videos/mosaic-evolve-desktop.mp4 (~9.5MB, 1080p, 4-frame
 * keyframe interval), public/videos/mosaic-evolve-mobile.mp4 (~1.4MB, 540p).
 * Poster: public/images/mosaic-evolve-poster.jpg (last frame, high-quality
 * still) — paints instantly and covers reduced-motion/no-JS on both.
 */
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WAITLIST_PATH } from '@/const';

gsap.registerPlugin(ScrollTrigger);

const LG_QUERY = '(min-width: 1024px)';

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mobileContentRef = useRef<HTMLDivElement>(null);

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

  // Mobile card: simple looping autoplay — no scrubbing, so nothing to stall.
  useEffect(() => {
    if (isDesktop) return;
    const video = mobileVideoRef.current;
    if (!video) return;
    video.play().catch(() => {
      /* autoplay blocked — poster frame covers this */
    });
  }, [isDesktop]);

  // Warm up the desktop video so iOS/Safari actually paints a frame before
  // any scrubbing happens, then immediately pause once metadata is ready.
  useEffect(() => {
    if (!isDesktop) return;
    const video = videoRef.current;
    if (!video) return;

    const warmUp = () => {
      video.play()
        .then(() => video.pause())
        .catch(() => {});
    };

    if (video.readyState >= 1) warmUp();
    else video.addEventListener('loadedmetadata', warmUp, { once: true });

    return () => video.removeEventListener('loadedmetadata', warmUp);
  }, [isDesktop]);

  // Reserve the pinned scroll space synchronously, on mount — this only
  // depends on viewport height, never on the video. Every other section on
  // the page measures its own ScrollTrigger position off the full document
  // height as soon as it mounts, so if this ran later (e.g. gated behind the
  // video's async 'loadedmetadata' event, as it originally was) the page
  // would grow out from under them well after those measurements were taken,
  // permanently offsetting every reveal animation below the hero.
  useEffect(() => {
    if (!isDesktop || reduceMotion) return;
    const container = containerRef.current;
    if (!container) return;
    const vh = window.innerHeight;
    container.style.height = `${vh + vh * 1.4}px`;
  }, [isDesktop, reduceMotion]);

  // Scroll-driven scrubbing (desktop only). Seeks are gated: only one
  // in-flight `currentTime` assignment at a time, and a newer scroll
  // position always overwrites a stale pending one rather than queuing
  // behind it — this is what keeps the scrub glued to the scrollbar
  // instead of lagging or visibly catching up after the user stops.
  useEffect(() => {
    if (!isDesktop || reduceMotion) return;
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    let st: ScrollTrigger | undefined;
    let seeking = false;
    let pendingTime: number | null = null;

    const onSeeked = () => {
      seeking = false;
      if (pendingTime !== null) {
        const t = pendingTime;
        pendingTime = null;
        seeking = true;
        video.currentTime = t;
      }
    };
    video.addEventListener('seeked', onSeeked);

    const setup = () => {
      const duration = video.duration;
      if (!duration || Number.isNaN(duration)) return;

      st = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          const t = self.progress * duration;
          if (seeking) {
            pendingTime = t;
          } else {
            seeking = true;
            video.currentTime = t;
          }
        },
      });
    };

    if (video.readyState >= 1) setup();
    else video.addEventListener('loadedmetadata', setup, { once: true });

    return () => {
      st?.kill();
      video.removeEventListener('loadedmetadata', setup);
      video.removeEventListener('seeked', onSeeked);
    };
  }, [isDesktop, reduceMotion]);

  // If motion is reduced, just let the desktop video play through once.
  useEffect(() => {
    if (!isDesktop || !reduceMotion) return;
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, [isDesktop, reduceMotion]);

  // Subtle 3D tilt on mouse move (desktop only) — rAF-throttled so it never
  // spawns more than one tween per frame regardless of how fast mousemove fires.
  useEffect(() => {
    if (!isDesktop || reduceMotion) return;
    const sticky = stickyRef.current;
    const video = videoRef.current;
    if (!sticky || !video) return;

    let queued = false;
    let nx = 0;
    let ny = 0;

    const applyTilt = () => {
      queued = false;
      gsap.to(video, { rotateY: nx * 1.5, rotateX: -ny * 1.5, duration: 1.4, ease: 'power2.out' });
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
      gsap.to(video, { rotateY: 0, rotateX: 0, duration: 1.8, ease: 'power3.out' });
    };

    sticky.addEventListener('mousemove', onMove, { passive: true });
    sticky.addEventListener('mouseleave', onLeave);
    return () => {
      sticky.removeEventListener('mousemove', onMove);
      sticky.removeEventListener('mouseleave', onLeave);
    };
  }, [isDesktop, reduceMotion]);

  // Staggered entrance for whichever hero copy is currently mounted.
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
      {/* ── Desktop / large screens: pinned, full-bleed scroll-scrub ── */}
      <div ref={containerRef} className="relative w-full hidden lg:block" style={{ height: '100vh' }}>
        <div
          ref={stickyRef}
          className="sticky top-0 w-full h-screen overflow-hidden bg-mosaic-cream"
          style={{ perspective: '1400px' }}
        >
          <div className="mosaic-blob w-[420px] h-[420px] bg-mosaic-purple -top-32 -left-32 z-0" />
          <div className="mosaic-blob w-[380px] h-[380px] bg-mosaic-orange top-10 -right-24 z-0" />

          {isDesktop && (
            <video
              ref={videoRef}
              className="absolute inset-0 z-[1] w-full h-full object-cover"
              style={{ willChange: 'transform' }}
              src="/videos/mosaic-evolve-desktop.mp4"
              poster="/images/mosaic-evolve-poster.jpg"
              muted
              playsInline
              preload="auto"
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

      {/* ── Mobile / tablet: compact hero, prominent looping video card,
          text in normal flow underneath — nothing pinned, nothing overlapping. ── */}
      <section className="lg:hidden relative w-full pt-32 pb-16 px-6 sm:px-10 overflow-hidden bg-mosaic-cream">
        <div className="mosaic-blob w-[300px] h-[300px] bg-mosaic-purple -top-20 -left-20 z-0" />
        <div className="mosaic-blob w-[260px] h-[260px] bg-mosaic-orange top-0 -right-16 z-0" />

        <div ref={mobileContentRef} className="relative z-10 max-w-lg mx-auto text-center">
          <div className="hero-in relative aspect-square w-full max-w-[380px] mx-auto rounded-[2rem] overflow-hidden shadow-xl shadow-mosaic-purple/10 mb-8">
            {!isDesktop && (
              <video
                ref={mobileVideoRef}
                className="absolute inset-0 w-full h-full object-cover"
                src="/videos/mosaic-evolve-mobile.mp4"
                poster="/images/mosaic-evolve-poster.jpg"
                muted
                loop
                playsInline
                preload="auto"
                aria-label="The Human Mosaic brand mark assembling from scattered mosaic tiles"
              />
            )}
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
