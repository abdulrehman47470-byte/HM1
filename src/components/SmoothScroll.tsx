/**
 * Global smooth-scroll: drives the page with Lenis and drops GSAP's ticker in
 * as its RAF loop, so Lenis and ScrollTrigger (used by the hero frame-sequence
 * and section reveals) share one animation frame instead of racing two RAF
 * loops against each other. Lag smoothing is disabled per GSAP's own Lenis
 * integration guidance — it fights Lenis's own easing and causes stutter.
 */
import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    // Exposed so other code (e.g. ScrollToTop) can route scroll jumps
    // through Lenis instead of calling native window.scrollTo() — a raw
    // native scroll gets silently overridden on Lenis's next rAF tick,
    // since Lenis drives scroll off its own internal target position.
    __lenis?: Lenis;
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });
    window.__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return null;
}
