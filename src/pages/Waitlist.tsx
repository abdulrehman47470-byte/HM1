import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WaitlistForm from '@/components/WaitlistForm';
import { Users, Heart, DoorOpen } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const reasons = [
  { icon: Users, text: 'Be first to know when The Human Mosaic officially launches' },
  { icon: Heart, text: 'Get considered as a founding member from day one' },
  { icon: DoorOpen, text: 'Help shape a community built for connection, diversity, and growth' },
];

export default function Waitlist() {
  const heroRef = useScrollReveal<HTMLElement>({ selector: '.reveal-item', y: 28, threshold: 0, duration: 0.7 });

  return (
    <div className="bg-mosaic-cream min-h-screen">
      <Navbar />
      <main>
        <section ref={heroRef} className="relative w-full pt-40 pb-24 overflow-hidden">
          <div className="mosaic-blob w-[420px] h-[420px] bg-mosaic-purple -top-32 -left-32" />
          <div className="mosaic-blob w-[320px] h-[320px] bg-mosaic-orange top-20 -right-20" />

          <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-item">
              <span className="text-mosaic-orange font-display text-sm font-bold tracking-[0.3em] uppercase">
                Join the Waitlist
              </span>
              <h1 className="font-display text-5xl md:text-6xl font-semibold text-mosaic-purple mt-4 mb-6 leading-tight">
                Be part of the mosaic from the start.
              </h1>
              <p className="text-mosaic-charcoal/70 text-lg leading-relaxed mb-10">
                The Human Mosaic hasn't launched publicly yet — and that's on purpose. We're building the
                waitlist first, so the people who care most can help shape what comes next as founding
                members.
              </p>

              <div className="space-y-5">
                {reasons.map((reason) => (
                  <div key={reason.text} className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-mosaic-purple flex items-center justify-center shrink-0">
                      <reason.icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-mosaic-charcoal/70">{reason.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal-item bg-white rounded-3xl p-8 md:p-10 border border-mosaic-purple/5 shadow-xl shadow-mosaic-purple/5">
              <h2 className="font-display text-2xl font-semibold text-mosaic-purple mb-2">Reserve your spot</h2>
              <p className="text-mosaic-charcoal/60 text-sm mb-8">Takes less than a minute.</p>
              <WaitlistForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
