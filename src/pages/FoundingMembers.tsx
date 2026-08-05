import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WaitlistForm from '@/components/WaitlistForm';
import { Star, Vote, Users, Sparkles, Heart, Megaphone } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const perks = [
  {
    icon: Star,
    title: 'Founding recognition',
    description: 'Be permanently recognized as one of the original founding members of The Human Mosaic.',
  },
  {
    icon: Vote,
    title: 'A real voice',
    description: 'Help shape our first programs, priorities, and the direction the community grows in.',
  },
  {
    icon: Sparkles,
    title: 'First access',
    description: 'Get early access to events, launches, and opportunities before they open to the public.',
  },
  {
    icon: Users,
    title: 'A founding network',
    description: 'Connect directly with the other families and individuals building this from the ground up.',
  },
  {
    icon: Heart,
    title: 'Direct impact',
    description: 'Your early support directly shapes how we support families and create opportunity.',
  },
  {
    icon: Megaphone,
    title: 'Ongoing input',
    description: 'Stay in the loop with founder updates and have a standing channel to share feedback.',
  },
];

export default function FoundingMembers() {
  const perksRef = useScrollReveal<HTMLElement>({ selector: '.perk-card', y: 36, stagger: 0.08 });

  return (
    <div className="bg-mosaic-cream min-h-screen">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative w-full pt-40 pb-16 mosaic-gradient">
          <div className="relative z-10 w-full px-6 lg:px-12 text-center text-white">
            <span className="font-display text-sm font-bold tracking-[0.3em] uppercase text-white/80">
              Founding Membership
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-semibold mt-4 mb-6">
              Be one of the first pieces.
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
              Before The Human Mosaic opens to the public, we're inviting a small group of founding members
              to help build it with us — not just support it from the sidelines.
            </p>
          </div>
        </section>

        {/* Why Founding Membership */}
        <section ref={perksRef} className="w-full px-6 lg:px-12 py-20 bg-white">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mb-6">
              Why founding membership matters
            </h2>
            <p className="text-mosaic-charcoal/70 text-lg leading-relaxed">
              A mosaic is only as strong as its first pieces. Founding members aren't just early supporters —
              they're the people whose input, energy, and belief shape what this community becomes for
              everyone who joins after them.
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk) => (
              <div
                key={perk.title}
                className="perk-card bg-mosaic-cream rounded-2xl p-8 border border-mosaic-purple/5 hover:border-mosaic-orange/30 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-full bg-mosaic-purple flex items-center justify-center mb-6 group-hover:bg-mosaic-orange transition-colors">
                  <perk.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display text-xl font-semibold text-mosaic-purple mb-2">{perk.title}</h3>
                <p className="text-mosaic-charcoal/60 text-sm leading-relaxed">{perk.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Payment portal note */}
        <section className="w-full px-6 lg:px-12 py-16">
          <div className="max-w-3xl mx-auto text-center bg-white rounded-2xl p-8 border border-dashed border-mosaic-purple/20">
            <p className="text-mosaic-charcoal/60 leading-relaxed">
              Founding membership is currently <strong className="text-mosaic-purple">free to join via the waitlist</strong>.
              A membership contribution or payment option may be introduced later as the community grows —
              nothing is required today.
            </p>
          </div>
        </section>

        {/* Form */}
        <section className="w-full px-6 lg:px-12 py-8 pb-24">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-mosaic-purple mb-4">
              Claim your founding spot
            </h2>
            <p className="text-mosaic-charcoal/60 mb-10">
              Add your name to the waitlist below and let us know you're joining as a founding member.
            </p>
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-mosaic-purple/5 text-left">
              <WaitlistForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
