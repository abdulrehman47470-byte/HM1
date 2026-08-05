import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface ScrollRevealOptions {
  /** Selector (within the returned ref's element) for the items to reveal. */
  selector?: string;
  y?: number;
  stagger?: number;
  duration?: number;
  /** Fraction of the target that must be visible before it reveals. */
  threshold?: number;
  /** IntersectionObserver rootMargin — negative bottom fires a bit early. */
  rootMargin?: string;
}

/**
 * Fades + rises elements matching `selector` into view as their container
 * enters the viewport, via IntersectionObserver rather than GSAP
 * ScrollTrigger's position-based triggers. ScrollTrigger caches each
 * trigger's start/end as pixel offsets at creation time — anything that
 * changes page height afterwards (an async-loaded hero, a web font
 * swapping in) leaves those pixel offsets stale, and the reveal can end up
 * permanently stuck at its pre-animation opacity:0 because the scroll
 * position it was waiting for no longer lines up with anything.
 * IntersectionObserver has no such cache: it re-evaluates against the
 * element's actual current position on every intersection change, so it
 * can't drift out of sync with layout the way a cached pixel trigger can.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>({
  selector = '.reveal-item',
  y = 32,
  stagger = 0.1,
  duration = 0.8,
  threshold = 0.1,
  rootMargin = '0px 0px -10% 0px',
}: ScrollRevealOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (!targets.length) return;

    gsap.set(targets, { y, opacity: 0 });

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          gsap.to(targets, { y: 0, opacity: 1, duration, stagger, ease: 'power3.out' });
          io.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    io.observe(root);

    return () => {
      io.disconnect();
      gsap.set(targets, { clearProps: 'opacity,transform' });
    };
  }, [selector, y, stagger, duration, threshold, rootMargin]);

  return ref;
}
