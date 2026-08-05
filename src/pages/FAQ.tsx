import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const faqs = [
  {
    question: 'What is The Human Mosaic?',
    answer:
      "The Human Mosaic is a community initiative focused on building community, supporting families, and creating opportunity — grounded in connection, diversity, and growth. We're currently in our pre-launch, waitlist phase.",
  },
  {
    question: 'Is The Human Mosaic a nonprofit?',
    answer:
      "We haven't finalized our legal structure yet — we're still deciding between operating as a nonprofit or a social enterprise. Either way, the mission stays the same: a scalable, mission-driven community initiative built for the people it serves.",
  },
  {
    question: 'What does it mean to be a founding member?',
    answer:
      'Founding members are the first people to join The Human Mosaic before public launch. They get early access, a direct voice in shaping our first programs and priorities, and recognition as part of the original community that built this from the ground up.',
  },
  {
    question: 'Does it cost anything to join the waitlist or become a founding member?',
    answer:
      "No — joining the waitlist and becoming a founding member is free right now. A payment portal or membership contribution option may be added in the future, but it isn't a priority today.",
  },
  {
    question: 'When does The Human Mosaic launch?',
    answer:
      "We don't have a public launch date yet. Joining the waitlist is the best way to be notified as soon as we do, and founding members will hear first.",
  },
  {
    question: 'How can I stay in touch or follow along?',
    answer:
      'Join the waitlist for updates, follow us on social media, or reach out directly through our Contact page — we read every message.',
  },
];

export default function FAQ() {
  const faqRef = useScrollReveal<HTMLElement>({ selector: '[data-slot="accordion-item"]', y: 20, stagger: 0.06 });

  return (
    <div className="bg-mosaic-cream min-h-screen">
      <Navbar />
      <main>
        <section className="relative w-full pt-40 pb-16">
          <div className="relative z-10 w-full px-6 lg:px-12 text-center">
            <span className="text-mosaic-orange font-display text-sm font-bold tracking-[0.3em] uppercase">
              FAQ
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-semibold text-mosaic-purple mt-4 mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-mosaic-charcoal/60 text-lg max-w-xl mx-auto">
              Everything you need to know about The Human Mosaic, the waitlist, and founding membership.
            </p>
          </div>
        </section>

        <section ref={faqRef} className="w-full px-6 lg:px-12 pb-20">
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 md:p-10 border border-mosaic-purple/5">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem key={faq.question} value={`item-${i}`} className="border-mosaic-purple/10">
                  <AccordionTrigger className="text-mosaic-purple font-display text-lg font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-mosaic-charcoal/70 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="w-full px-6 lg:px-12 pb-24">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-mosaic-charcoal/60 mb-6">Still have questions?</p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-mosaic-purple hover:bg-mosaic-purple-dark text-white px-8 py-4 rounded-full font-display text-sm font-bold tracking-wide transition-all duration-300 hover:scale-105"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
