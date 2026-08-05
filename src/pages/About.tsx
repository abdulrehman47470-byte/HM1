import { useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Link } from 'react-router';
import { Quote, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MISSION_VALUES } from '@/lib/mission-data';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Scoped to this component's own tweens/triggers — reverting the whole
    // context on unmount, rather than ScrollTrigger.getAll().kill(), avoids
    // tearing down ScrollTriggers owned by other still-mounted components.
    const ctx = gsap.context(() => {
      gsap.from(section.querySelectorAll('.animate-in'), {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-mosaic-cream min-h-screen">
      <Navbar />
      <main>
        {/* Hero Banner */}
        <section className="relative w-full pt-40 pb-20">
          <div className="mosaic-blob w-[420px] h-[420px] bg-mosaic-purple -top-32 -left-32" />
          <div className="mosaic-blob w-[320px] h-[320px] bg-mosaic-orange top-10 -right-16" />
          <div className="relative z-10 w-full px-6 lg:px-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-mosaic-orange" />
              <span className="text-mosaic-orange font-display text-sm font-bold tracking-[0.3em] uppercase">
                Our Story
              </span>
              <div className="w-12 h-[2px] bg-mosaic-orange" />
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-semibold text-mosaic-purple mb-6">
              Why The Human Mosaic
            </h1>
            <p className="text-mosaic-charcoal/60 text-lg max-w-2xl mx-auto leading-relaxed">
              Every mosaic begins with someone who decides the broken pieces can become something whole.
            </p>
          </div>
        </section>

        {/* Founder Story */}
        <section ref={sectionRef} className="w-full px-6 lg:px-12 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-7xl mx-auto">
            <div className="animate-in order-2 lg:order-1">
              <span className="text-mosaic-orange font-display text-sm font-bold tracking-[0.3em] uppercase">
                The Founder
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple leading-tight mt-4 mb-6">
                A vision for community, built from the ground up
              </h2>
              <p className="text-mosaic-charcoal/70 text-lg leading-relaxed mb-6">
                The Human Mosaic began with a simple belief: community shouldn't be something you have to go
                looking for — it should be something built intentionally, for everyone, from families to
                individuals to the people who support them. The idea was to create something scalable, not a
                one-time effort, but a lasting initiative that grows with the people it serves.
              </p>
              <p className="text-mosaic-charcoal/70 text-lg leading-relaxed mb-8">
                Like a mosaic, the vision is that every person — every background, every mind, every story —
                is a piece that makes the whole picture stronger. That idea is still being built in the open,
                and founding members are being invited to help shape it from day one.
              </p>

              <div className="bg-white rounded-2xl p-6 border border-dashed border-mosaic-purple/20 flex gap-4 items-start">
                <Quote className="w-8 h-8 text-mosaic-orange shrink-0" />
                <div>
                  <p className="text-mosaic-charcoal/70 italic mb-2">
                    "Add the founder's personal story here — their background, what led them to start The
                    Human Mosaic, and their vision for where it's headed."
                  </p>
                  <p className="text-sm text-mosaic-charcoal/40">— Founder Name, placeholder pending your input</p>
                </div>
              </div>
            </div>
            <div className="animate-in order-1 lg:order-2">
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
          </div>
        </section>

        {/* What We're Building */}
        <section className="w-full px-6 lg:px-12 py-20 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mb-6">
              What We're Building
            </h2>
            <p className="text-mosaic-charcoal/70 text-lg leading-relaxed mb-6">
              The Human Mosaic is a scalable, mission-driven community initiative — the exact structure
              (nonprofit or social enterprise) is still being finalized, but the mission isn't: build
              community, support families, create opportunity, and grow a network rooted in connection and
              diversity.
            </p>
            <p className="text-mosaic-charcoal/70 text-lg leading-relaxed">
              We're starting small and intentional — building a waitlist of people who believe in this vision
              before we open our doors, so the first members can help shape what comes next.
            </p>
          </div>
        </section>

        {/* Values recap */}
        <section className="w-full px-6 lg:px-12 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mb-4">
                What Guides Us
              </h2>
              <p className="text-mosaic-charcoal/60 text-lg max-w-2xl mx-auto">
                Six pieces of the same picture.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MISSION_VALUES.map((value) => (
                <div
                  key={value.title}
                  className="bg-white rounded-2xl p-8 border border-mosaic-purple/5 hover:border-mosaic-orange/30 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-full bg-mosaic-purple flex items-center justify-center mb-6 group-hover:bg-mosaic-orange transition-colors">
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-mosaic-purple mb-3">{value.title}</h3>
                  <p className="text-mosaic-charcoal/60 text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="w-full px-6 lg:px-12 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mb-6">
              Want to help shape this from the start?
            </h2>
            <p className="text-mosaic-charcoal/60 text-lg mb-8">
              Join the waitlist and become a founding member of The Human Mosaic.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/waitlist"
                className="inline-flex items-center justify-center gap-2 bg-mosaic-purple hover:bg-mosaic-purple-dark text-white px-8 py-4 rounded-full font-display text-sm font-bold tracking-wide transition-all duration-300 hover:scale-105"
              >
                Join the Waitlist
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/founding-members"
                className="inline-flex items-center justify-center gap-2 border border-mosaic-purple/20 text-mosaic-purple hover:bg-mosaic-purple/5 px-8 py-4 rounded-full font-display text-sm font-bold tracking-wide transition-all duration-300"
              >
                Founding Membership
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
