/**
 * Lottie-driven sparkle icon for the hero eyebrow badge — replaces the static
 * lucide Sparkles glyph with a small looping twinkle (public/lottie/sparkle-pulse.json).
 * lottie-web's SVG renderer only runs while mounted and visible; the
 * animation is destroyed on unmount, and reduced-motion users get a single
 * static frame instead of a loop.
 */
import { useEffect, useRef } from 'react';
import lottie, { type AnimationItem } from 'lottie-web';

export default function SparkleBadge({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const anim: AnimationItem = lottie.loadAnimation({
      container,
      renderer: 'svg',
      loop: !prefersReducedMotion,
      autoplay: !prefersReducedMotion,
      path: '/lottie/sparkle-pulse.json',
    });

    return () => anim.destroy();
  }, []);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}
