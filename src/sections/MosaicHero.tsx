import { Link } from 'react-router';
import { ArrowRight, Sparkles } from 'lucide-react';
import { WAITLIST_PATH } from '@/const';

export default function MosaicHero() {
  return (
    <section className="relative w-full pt-40 pb-28 overflow-hidden">
      {/* Ambient blobs */}
      <div className="mosaic-blob w-[420px] h-[420px] bg-mosaic-purple -top-32 -left-32" />
      <div className="mosaic-blob w-[380px] h-[380px] bg-mosaic-orange top-10 -right-24" />
      <div className="mosaic-blob w-[320px] h-[320px] bg-mosaic-green bottom-0 left-1/3" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 text-center">
        <div className="inline-flex items-center gap-2 bg-white/70 border border-mosaic-purple/10 rounded-full px-4 py-2 mb-8">
          <Sparkles className="w-4 h-4 text-mosaic-orange" />
          <span className="text-sm font-medium text-mosaic-purple tracking-wide">Now accepting founding members</span>
        </div>

        <img
          src="/images/logo.jpg"
          alt="The Human Mosaic"
          className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover mx-auto mb-8 shadow-lg shadow-mosaic-purple/10"
        />

        <h1 className="font-display text-5xl md:text-7xl font-semibold text-mosaic-purple leading-[1.05] mb-6">
          Where every mind belongs.
          <br />
          <span className="mosaic-gradient-text">Every piece matters.</span>
        </h1>

        <p className="text-mosaic-charcoal/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          The Human Mosaic is a community initiative built to bring people together — supporting families,
          creating opportunity, and celebrating the connection and diversity that make us stronger as a whole.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to={WAITLIST_PATH}
            className="inline-flex items-center justify-center gap-2 bg-mosaic-purple hover:bg-mosaic-purple-dark text-white px-8 py-4 rounded-full font-display text-base font-semibold tracking-wide transition-all duration-300 hover:scale-105"
          >
            Join the Waitlist
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/founding-members"
            className="inline-flex items-center justify-center gap-2 border border-mosaic-purple/20 text-mosaic-purple hover:bg-mosaic-purple/5 px-8 py-4 rounded-full font-display text-base font-semibold tracking-wide transition-all duration-300"
          >
            Become a Founding Member
          </Link>
        </div>
      </div>
    </section>
  );
}
