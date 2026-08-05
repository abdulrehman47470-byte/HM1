import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const stats = [
  { value: '2,400+', label: 'Roofs Installed' },
  { value: '52+', label: 'Years Experience' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '90+', label: 'Active Projects' },
  { value: '15', label: 'Industry Awards' },
  { value: '24/7', label: 'Support Available' },
];

export default function StatsTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track1 = track1Ref.current;
    const track2 = track2Ref.current;
    if (!track1 || !track2) return;

    // Clone track1 items to track2 for seamless loop
    track2.innerHTML = track1.innerHTML;

    const tl = gsap.timeline({ repeat: -1 });
    tl.to([track1, track2], {
      xPercent: -100,
      duration: 30,
      ease: 'none',
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="w-full py-8 bg-[#060606] border-y border-white/5 overflow-hidden">
      <div ref={containerRef} className="relative flex">
        <div
          ref={track1Ref}
          className="flex items-center shrink-0 will-change-transform"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex items-center gap-8 px-12 shrink-0"
              style={{ transform: 'skewX(-8deg)' }}
            >
              <span className="font-display text-5xl md:text-7xl font-bold text-white whitespace-nowrap">
                {stat.value}
              </span>
              <span className="text-white/40 text-sm uppercase tracking-widest whitespace-nowrap">
                {stat.label}
              </span>
              <div className="w-2 h-2 bg-[#d91d1d] rotate-45" />
            </div>
          ))}
        </div>
        <div
          ref={track2Ref}
          className="flex items-center shrink-0 will-change-transform absolute left-full top-0"
        />
      </div>
    </section>
  );
}
