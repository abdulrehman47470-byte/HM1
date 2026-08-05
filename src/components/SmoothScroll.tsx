import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Global smooth-scroll driver. Lenis intercepts wheel/touch input and eases
 * the page's native scroll position instead of jumping straight to it, which
 * is what makes small scroll movements feel fluid instead of stepping frame
 * by frame. It's synced onto GSAP's own ticker (instead of its own rAF loop)
 * so every ScrollTrigger-driven animation across the site — the hero scrub,
 * section reveals — reads from the same clock and stays in lockstep with it.
 * Renders nothing; it only needs to exist once, above the router outlet, so
 * it survives route changes instead of restarting per page.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.15,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return null;
}
