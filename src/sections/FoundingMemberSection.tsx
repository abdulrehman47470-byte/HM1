import { Link } from 'react-router';
import { ArrowRight, Star, Users, Vote } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const perks = [
  { icon: Star, text: 'Recognized as an original founding member' },
  { icon: Vote, text: 'A voice in shaping our programs and priorities' },
  { icon: Users, text: 'First access to events and community launches' },
];

export default function FoundingMemberSection() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="w-full px-6 lg:px-12 py-24 mosaic-gradient">
      <div className="max-w-5xl mx-auto text-center text-white">
        <span className="reveal-item font-display text-sm font-bold tracking-[0.3em] uppercase text-white/80 block">
          Founding Membership
        </span>
        <h2 className="reveal-item font-display text-4xl md:text-5xl font-semibold mt-4 mb-6">
          Help lay the first pieces of the mosaic.
        </h2>
        <p className="reveal-item text-white/80 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
          We are inviting a small group of founding members to join us before public launch — people who
          believe in building community, supporting families, and creating opportunity from the ground up.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {perks.map((perk) => (
            <div key={perk.text} className="reveal-item mosaic-glass rounded-2xl p-6 bg-white/10 border-white/20">
              <perk.icon className="w-8 h-8 text-white mx-auto mb-3" />
              <p className="text-white/90 text-sm leading-relaxed">{perk.text}</p>
            </div>
          ))}
        </div>

        <Link
          to="/founding-members"
          className="reveal-item inline-flex items-center justify-center gap-2 bg-white text-mosaic-purple hover:bg-mosaic-cream px-8 py-4 rounded-full font-display text-base font-semibold tracking-wide transition-all duration-300 hover:scale-105"
        >
          Learn About Founding Membership
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}
