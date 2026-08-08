import { Link } from 'react-router';
import { ArrowRight, Quote } from 'lucide-react';

export default function FounderTeaserSection() {
  return (
    <section className="w-full px-6 lg:px-12 py-24 bg-mosaic-cream">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
        <div className="lg:col-span-2">
          <div className="relative aspect-square flex items-center justify-center">
            <div className="mosaic-blob w-64 h-64 bg-mosaic-orange -top-4 -left-4" />
            <div className="mosaic-blob w-52 h-52 bg-mosaic-green -bottom-6 -right-6" />
            <img
              src="/images/logo-mark.png"
              alt="The Human Mosaic mosaic mark"
              loading="lazy"
              decoding="async"
              className="relative z-10 w-3/4 h-3/4 max-w-sm object-contain drop-shadow-2xl"
            />
          </div>
        </div>
        <div className="lg:col-span-3">
          <Quote className="w-10 h-10 text-mosaic-orange mb-4" />
          <p className="font-display text-2xl md:text-3xl text-mosaic-purple leading-snug mb-6">
            "I'm not building this because it's a good idea on paper. I'm building it because I lived the
            gap — and I'm not willing to quit until other families don't have to."
          </p>
          <p className="text-mosaic-charcoal/60 leading-relaxed mb-2">— Founder, The Human Mosaic</p>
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
