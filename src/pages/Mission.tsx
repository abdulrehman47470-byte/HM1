import { Link } from 'react-router';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight } from 'lucide-react';
import { MISSION_STATEMENT, MISSION_VALUES, VISION_STATEMENT, PHILOSOPHY_STATEMENT, LANGUAGE_NOTE } from '@/lib/mission-data';

export default function Mission() {
  return (
    <div className="bg-mosaic-cream min-h-screen">
      <Navbar />
      <main>
        {/* Hero Banner */}
        <section className="relative w-full pt-40 pb-20">
          <div className="mosaic-blob w-[420px] h-[420px] bg-mosaic-green -top-32 -right-32" />
          <div className="relative z-10 w-full px-6 lg:px-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-mosaic-orange" />
              <span className="text-mosaic-orange font-display text-sm font-bold tracking-[0.3em] uppercase">
                Mission & Values
              </span>
              <div className="w-12 h-[2px] bg-mosaic-orange" />
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-semibold text-mosaic-purple mb-6">
              One picture, many pieces
            </h1>
            <p className="text-mosaic-charcoal/60 text-lg max-w-2xl mx-auto leading-relaxed">{MISSION_STATEMENT}</p>
          </div>
        </section>

        {/* Vision */}
        <section className="w-full px-6 lg:px-12">
          <div className="max-w-4xl mx-auto bg-mosaic-purple rounded-3xl p-10 md:p-14 text-center">
            <span className="text-white/60 font-display text-xs font-bold tracking-[0.3em] uppercase">
              Our Vision
            </span>
            <p className="text-white font-display text-xl md:text-2xl leading-relaxed mt-4">
              {VISION_STATEMENT}
            </p>
          </div>
        </section>

        {/* Philosophy */}
        <section className="w-full px-6 lg:px-12 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-mosaic-orange font-display text-sm font-bold tracking-[0.3em] uppercase">
              Our Philosophy
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-mosaic-purple mt-4 mb-6">
              Why we're called a mosaic
            </h2>
            <p className="text-mosaic-charcoal/70 text-lg leading-relaxed">{PHILOSOPHY_STATEMENT}</p>
          </div>
        </section>

        {/* Values Detail */}
        <section className="w-full px-6 lg:px-12 py-20">
          <div className="max-w-5xl mx-auto space-y-6">
            {MISSION_VALUES.map((value, i) => (
              <div
                key={value.title}
                className={`relative overflow-hidden flex flex-col md:flex-row items-center gap-8 bg-white rounded-3xl p-8 md:p-10 border border-mosaic-purple/5 ${
                  i % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <img
                  src="/images/logo-mark.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute -bottom-8 -right-8 w-32 h-32 object-contain opacity-[0.05] pointer-events-none select-none"
                />
                <div className="w-20 h-20 rounded-full bg-mosaic-purple flex items-center justify-center shrink-0 relative z-10">
                  <value.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-center md:text-left">
                  <h2 className="font-display text-2xl md:text-3xl font-semibold text-mosaic-purple mb-2">
                    {value.title}
                  </h2>
                  <p className="text-mosaic-orange font-medium mb-3">{value.description}</p>
                  <p className="text-mosaic-charcoal/60 leading-relaxed">{value.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Note on Language */}
        <section className="w-full px-6 lg:px-12 pb-4">
          <div className="max-w-3xl mx-auto bg-white rounded-2xl p-6 md:p-8 border border-dashed border-mosaic-purple/20">
            <h3 className="font-display text-sm font-bold tracking-[0.2em] uppercase text-mosaic-purple mb-3">
              A Note on Language
            </h3>
            <p className="text-mosaic-charcoal/60 text-sm leading-relaxed">{LANGUAGE_NOTE}</p>
          </div>
        </section>

        {/* CTA */}
        <section className="w-full px-6 lg:px-12 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mb-6">
              These values only mean something in practice.
            </h2>
            <p className="text-mosaic-charcoal/60 text-lg mb-8">
              Join the waitlist and help us put them into action from day one.
            </p>
            <Link
              to="/waitlist"
              className="inline-flex items-center justify-center gap-2 bg-mosaic-purple hover:bg-mosaic-purple-dark text-white px-8 py-4 rounded-full font-display text-sm font-bold tracking-wide transition-all duration-300 hover:scale-105"
            >
              Join the Waitlist
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
