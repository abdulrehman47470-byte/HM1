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

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="bg-mosaic-cream min-h-screen">
      <Navbar />
      <main>
        {/* Hero Banner */}
        <section className="relative w-full pt-40 pb-8">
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
        <section ref={sectionRef} className="w-full px-6 lg:px-12 pt-8 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-7xl mx-auto">
            <div className="animate-in order-2 lg:order-1">
              <span className="text-mosaic-orange font-display text-sm font-bold tracking-[0.3em] uppercase">
                The Founder
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple leading-tight mt-4 mb-6">
                A vision for community, built from the ground up
              </h2>
              <p className="text-mosaic-charcoal/70 text-lg leading-relaxed mb-6">
                The Human Mosaic began with one family's experience of love, loss, diagnosis, and the
                exhausting work of connecting systems that were never designed to connect. When the
                founder's daughter was four, she lost her grandmother — after the two had formed an
                extraordinary bond — and the family entered an unfamiliar world of grief support, play
                therapy, psychology, books, and conversations with teachers. Years later, diagnoses of ADHD
                and anxiety brought
                occupational therapy, assessments, executive-function support, school accommodations,
                funding applications, and waiting lists.
              </p>
              <p className="text-mosaic-charcoal/70 text-lg leading-relaxed mb-8">
                Every professional offered a valuable piece. No one helped connect the pieces. Like many
                families, the founder became the coordinator — carrying the responsibility of weaving
                together a path for which no map seemed to exist. The Human Mosaic exists so other families
                don't have to do that alone.
              </p>

              <div className="bg-white rounded-2xl p-6 border border-dashed border-mosaic-purple/20 flex gap-4 items-start">
                <Quote className="w-8 h-8 text-mosaic-orange shrink-0" />
                <div>
                  <p className="text-mosaic-charcoal/70 italic mb-2">
                    "I'm not building this because it's a good idea on paper. I'm building it because I
                    lived the gap — and I'm not willing to quit until other families don't have to."
                  </p>
                  <p className="text-sm text-mosaic-charcoal/40">— The Founder, The Human Mosaic</p>
                </div>
              </div>
            </div>
            <div className="animate-in order-1 lg:order-2">
              <div className="relative">
                <div className="mosaic-blob w-64 h-64 bg-mosaic-orange -top-10 -right-10" />
                <div className="mosaic-blob w-52 h-52 bg-mosaic-green -bottom-10 -left-10" />
                <div className="relative z-10">
                  <img
                    src="/images/logo-mark.png"
                    alt="The Human Mosaic"
                    loading="lazy"
                    decoding="async"
                    className="w-56 h-56 md:w-72 md:h-72 object-contain drop-shadow-xl mb-8 mx-auto"
                  />
                  <p className="font-display text-3xl md:text-4xl leading-snug mb-6">
                    <span className="text-mosaic-orange/50">&ldquo;</span>
                    <span className="mosaic-gradient-text">A mosaic is beautiful</span> because of its
                    distinct, uneven, individually shaped pieces — not despite them.
                    <span className="text-mosaic-orange/50">&rdquo;</span>
                  </p>
                  <p className="text-mosaic-charcoal/60 text-lg leading-relaxed">
                    Every piece matters to the whole image. That's how we believe communities should
                    treat neurodivergent people: not as fragments to be smoothed into sameness, but as
                    essential, unrepeatable pieces of a larger, more complete picture.
                  </p>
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
              The Human Mosaic connects families, professionals, educators, employers, researchers,
              governments, and community organizations to create lifelong pathways of belonging,
              opportunity, and participation. We're not another therapy clinic, school program, or
              single-issue nonprofit — we're the connector, the layer that helps every existing service work
              better, together.
            </p>
            <p className="text-mosaic-charcoal/70 text-lg leading-relaxed mb-8">
              We're beginning with a founding cohort of 20–30 families, combining navigation resources, live
              education, moderated peer community, and trusted partner access — so we can listen, measure,
              and refine before expanding further. We're starting small and intentional, building a waitlist
              of people who believe in this vision before we open our doors, so the first members can help
              shape what comes next.
            </p>
            <Link
              to="/approach"
              className="inline-flex items-center gap-2 text-mosaic-purple font-display font-semibold hover:text-mosaic-orange transition-colors"
            >
              See our full approach — the gap, the model, and how we begin
              <ArrowRight className="w-4 h-4" />
            </Link>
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
                Five pieces of the same picture.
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
