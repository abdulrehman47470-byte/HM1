import { Link } from 'react-router';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight } from 'lucide-react';
import { MISSION_STATEMENT, MISSION_VALUES } from '@/lib/mission-data';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Mission() {
  const valuesRef = useScrollReveal<HTMLElement>({ selector: '.value-card', y: 40, stagger: 0.08 });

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

        {/* Values Detail */}
        <section ref={valuesRef} className="w-full px-6 lg:px-12 py-20">
          <div className="max-w-5xl mx-auto space-y-6">
            {MISSION_VALUES.map((value, i) => (
              <div
                key={value.title}
                className={`value-card flex flex-col md:flex-row items-center gap-8 bg-white rounded-3xl p-8 md:p-10 border border-mosaic-purple/5 ${
                  i % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="w-20 h-20 rounded-full bg-mosaic-purple flex items-center justify-center shrink-0">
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
