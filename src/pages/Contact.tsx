import { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Send, CheckCircle2, Instagram, Facebook, Linkedin, X as XIcon } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '@/const';
import { submitToFormspree } from '@/lib/formspree';

gsap.registerPlugin(ScrollTrigger);

const socialIcons: Record<string, typeof Instagram> = {
  Instagram,
  Facebook,
  LinkedIn: Linkedin,
  X: XIcon,
};

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitting(true);
    try {
      await submitToFormspree('Contact Form', formData);
      setSubmitted(true);
    } catch {
      alert('Something went wrong sending your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-mosaic-cream min-h-screen">
      <Navbar />
      <main>
        {/* Hero Banner */}
        <section className="relative w-full pt-40 pb-16">
          <div className="mosaic-blob w-[380px] h-[380px] bg-mosaic-green -top-24 -left-24" />
          <div className="relative z-10 w-full px-6 lg:px-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-mosaic-orange" />
              <span className="text-mosaic-orange font-display text-sm font-bold tracking-[0.3em] uppercase">
                Contact Us
              </span>
              <div className="w-12 h-[2px] bg-mosaic-orange" />
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-semibold text-mosaic-purple mb-6">
              Get In Touch
            </h1>
            <p className="text-mosaic-charcoal/60 text-lg max-w-2xl mx-auto">
              Questions about The Human Mosaic, the waitlist, or founding membership? We'd love to hear from you.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section ref={sectionRef} className="w-full px-6 lg:px-12 py-20">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="animate-in">
              <h2 className="font-display text-3xl font-semibold text-mosaic-purple mb-6">
                Contact Information
              </h2>
              <p className="text-mosaic-charcoal/60 mb-10">
                Reach out any time — or fill out the form and we'll get back to you as soon as we can.
              </p>

              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-start gap-4 group mb-10">
                <div className="w-14 h-14 rounded-full bg-mosaic-purple flex items-center justify-center flex-shrink-0 group-hover:bg-mosaic-orange transition-colors">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-mosaic-charcoal/50 text-sm mb-1">Email</div>
                  <div className="text-mosaic-purple font-display font-semibold group-hover:text-mosaic-orange transition-colors">
                    {CONTACT_EMAIL}
                  </div>
                  <div className="text-xs text-mosaic-charcoal/40 mt-1">(Placeholder — update with real contact email)</div>
                </div>
              </a>

              <div>
                <div className="text-mosaic-charcoal/50 text-sm mb-3">Follow along</div>
                <div className="flex items-center gap-3">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = socialIcons[social.label] ?? Instagram;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className="w-11 h-11 rounded-full bg-white border border-mosaic-purple/10 hover:bg-mosaic-orange hover:border-mosaic-orange flex items-center justify-center transition-colors group"
                      >
                        <Icon className="w-5 h-5 text-mosaic-purple group-hover:text-white transition-colors" />
                      </a>
                    );
                  })}
                </div>
                <div className="text-xs text-mosaic-charcoal/40 mt-3">(Placeholder links — update with real profile URLs)</div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-in">
              <div className="bg-white rounded-3xl p-8 lg:p-10 border border-mosaic-purple/5">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="w-16 h-16 text-mosaic-green mx-auto mb-4" />
                    <h3 className="font-display text-2xl font-semibold text-mosaic-purple mb-2">Message Sent!</h3>
                    <p className="text-mosaic-charcoal/60">We'll get back to you soon.</p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-mosaic-orange font-display text-sm font-semibold tracking-wide hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="font-display text-2xl font-semibold text-mosaic-purple mb-6">Send Us a Message</h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="text-mosaic-charcoal/60 text-sm mb-2 block">Your Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-mosaic-cream border border-mosaic-purple/15 text-mosaic-charcoal rounded-xl px-4 py-3 focus:border-mosaic-orange focus:outline-none transition-colors"
                          placeholder="Jordan Rivera"
                        />
                      </div>
                      <div>
                        <label className="text-mosaic-charcoal/60 text-sm mb-2 block">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-mosaic-cream border border-mosaic-purple/15 text-mosaic-charcoal rounded-xl px-4 py-3 focus:border-mosaic-orange focus:outline-none transition-colors"
                          placeholder="you@example.com"
                        />
                      </div>
                      <div>
                        <label className="text-mosaic-charcoal/60 text-sm mb-2 block">Message *</label>
                        <textarea
                          required
                          rows={5}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-mosaic-cream border border-mosaic-purple/15 text-mosaic-charcoal rounded-xl px-4 py-3 focus:border-mosaic-orange focus:outline-none transition-colors resize-none"
                          placeholder="How can we help?"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full inline-flex items-center justify-center gap-2 bg-mosaic-purple hover:bg-mosaic-purple-dark text-white px-8 py-4 rounded-full font-display text-sm font-semibold tracking-wide transition-all duration-300 disabled:opacity-50"
                      >
                        <Send className="w-4 h-4" />
                        {submitting ? 'Sending...' : 'Send Message'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
