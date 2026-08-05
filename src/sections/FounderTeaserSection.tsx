import { Link } from 'react-router';
import { ArrowRight, Quote } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function FounderTeaserSection() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 40 });

  return (
    <section ref={sectionRef} className="w-full px-6 lg:px-12 py-24 bg-mosaic-cream">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
        <div className="reveal-item lg:col-span-2">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-white">
            <img
              src="/images/logo.jpg"
              alt="The Human Mosaic"
              width={800}
              height={800}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-mosaic-purple/90 backdrop-blur-sm py-2 text-center">
              <span className="text-white/80 text-xs">Founder photo coming soon</span>
            </div>
          </div>
        </div>
        <div className="reveal-item lg:col-span-3">
          <Quote className="w-10 h-10 text-mosaic-orange mb-4" />
          <p className="font-display text-2xl md:text-3xl text-mosaic-purple leading-snug mb-6">
            "Add the founder's own words here — why The Human Mosaic exists, and the vision behind it."
          </p>
          <p className="text-mosaic-charcoal/60 leading-relaxed mb-2">
            — Founder Name, Founder & Executive Director
            <span className="block text-xs text-mosaic-charcoal/40 mt-1">
              (Placeholder — replace with the real founder story once provided)
            </span>
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 mt-4 text-mosaic-purple font-display font-semibold hover:text-mosaic-orange transition-colors"
          >
            Read the full founder story
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
