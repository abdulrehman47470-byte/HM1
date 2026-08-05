import WaitlistForm from '@/components/WaitlistForm';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function WaitlistSection() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section id="waitlist" ref={sectionRef} className="w-full px-6 lg:px-12 py-24 bg-white">
      <div className="max-w-xl mx-auto text-center">
        <span className="reveal-item block text-mosaic-orange font-display text-sm font-bold tracking-[0.3em] uppercase">
          Join Us
        </span>
        <h2 className="reveal-item font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mt-4 mb-4">
          Be the first to know.
        </h2>
        <p className="reveal-item text-mosaic-charcoal/60 text-lg mb-10 leading-relaxed">
          Join the waitlist to follow our launch and be considered as a founding member of The Human Mosaic.
        </p>
        <div className="reveal-item bg-mosaic-cream rounded-3xl p-8 md:p-10 border border-mosaic-purple/5 text-left">
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
