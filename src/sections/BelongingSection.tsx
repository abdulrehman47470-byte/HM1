import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const belongingLines = [
  'Belonging is the parent who no longer feels alone after a diagnosis.',
  "It's the teacher who finally feels confident supporting every student, not just patient with them.",
  "It's the employer who discovers overlooked talent instead of screening it out.",
  "It's the child invited to the birthday party.",
  "It's the teenager who finds friends who understand them.",
  "It's the adult who is hired for their strengths — not despite their differences.",
];

export default function BelongingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.from(section.querySelectorAll('.animate-in'), {
      y: 40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="w-full px-6 lg:px-12 py-24 mosaic-gradient">
      <div className="max-w-3xl mx-auto text-center">
        <span className="animate-in text-white/60 font-display text-sm font-bold tracking-[0.3em] uppercase">
          What Belonging Looks Like
        </span>
        <p className="animate-in text-white/80 text-lg leading-relaxed mt-6 mb-12">
          Every part of what we're building — every program, every partnership — exists in service of one
          feeling. It's worth pausing to say plainly what that feeling actually is.
        </p>
        <div className="space-y-4 text-left mb-12">
          {belongingLines.map((line) => (
            <p
              key={line}
              className="animate-in font-display text-xl md:text-2xl text-white leading-snug border-l-2 border-white/40 pl-5"
            >
              {line}
            </p>
          ))}
        </div>
        <p className="animate-in text-white/70 leading-relaxed">
          None of that happens because of a policy or a program on its own. It happens because someone
          connected the pieces — quietly, reliably, before the family had to ask twice.
        </p>
      </div>
    </section>
  );
}
