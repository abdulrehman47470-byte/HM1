import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { MISSION_STATEMENT, MISSION_VALUES } from '@/lib/mission-data';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface MissionSectionProps {
  showAll?: boolean;
}

export default function MissionSection({ showAll = false }: MissionSectionProps) {
  const values = showAll ? MISSION_VALUES : MISSION_VALUES.slice(0, 6);
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="w-full px-6 lg:px-12 py-24 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="reveal-item text-center mb-16">
          <span className="text-mosaic-orange font-display text-sm font-bold tracking-[0.3em] uppercase">
            Our Mission
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mt-4 mb-6">
            One community. Many pieces.
          </h2>
          <p className="text-mosaic-charcoal/60 text-lg max-w-2xl mx-auto leading-relaxed">{MISSION_STATEMENT}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value) => (
            <div
              key={value.title}
              className="reveal-item bg-mosaic-cream rounded-2xl p-8 border border-mosaic-purple/5 hover:border-mosaic-orange/30 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-full bg-mosaic-purple flex items-center justify-center mb-6 group-hover:bg-mosaic-orange transition-colors">
                <value.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display text-xl font-semibold text-mosaic-purple mb-2">{value.title}</h3>
              <p className="text-mosaic-charcoal/70 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        {!showAll && (
          <div className="text-center mt-12">
            <Link
              to="/mission"
              className="inline-flex items-center gap-2 text-mosaic-purple font-display font-semibold hover:text-mosaic-orange transition-colors"
            >
              Read more about our mission & values
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
