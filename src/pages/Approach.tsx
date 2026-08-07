import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, Users, Handshake, Building2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const differentiators = [
  {
    icon: Users,
    title: 'Families',
    description: 'A clear starting plan, trusted resources, peer support, and less time spent coordinating alone.',
  },
  {
    icon: Handshake,
    title: 'Partners',
    description: 'Better referrals, collaboration, shared learning, and stronger community reach.',
  },
  {
    icon: Building2,
    title: 'Communities',
    description: 'Practical inclusion across schools, workplaces, recreation, research, and public systems.',
  },
];

const beginSteps = [
  'Launch a founding cohort of 20–30 paid family members.',
  'Combine navigation resources, live education, moderated peer community, and trusted partner access.',
  'Listen, measure, and refine before expanding programs or investing heavily in technology.',
  'Grow through diversified revenue: memberships, education, partnerships, events, sponsorships, grants, and philanthropy.',
];

const gapSigns = [
  'Families do not know where to begin after concerns, assessments, diagnoses, or school challenges.',
  'Healthcare, education, government funding, recreation, and community programs operate independently.',
  'Parents spend time and money through trial and error instead of guided decision-making.',
  'Schools and employers want to be inclusive but often lack practical tools and trusted partners.',
  'Providers and community organizations want to collaborate but lack a shared ecosystem.',
];

const theoryRows: [string, string, string][] = [
  [
    'Navigation, education, and peer support',
    'Less overwhelm and faster access to relevant help',
    'Stronger participation and family confidence',
  ],
  [
    'A trusted partner network',
    'Better referrals and less isolation among providers',
    'More coordinated community capacity',
  ],
  ['Practical school and employer training', 'Sustained inclusive decisions', 'Belonging in learning and work'],
];

const launchFocus = [
  {
    title: 'Founding Audience',
    text: 'Families with neurodivergent children and youth, beginning regionally and expanding through digital delivery.',
  },
  {
    title: 'First Offer',
    text: 'A paid family membership combining navigation resources, live education, peer community, and warm introductions to trusted partners.',
  },
  {
    title: 'Growth Model',
    text: 'Family memberships supported by school and employer services, professional education, events, sponsorships, grants, and philanthropy.',
  },
  {
    title: 'Core Positioning',
    text: 'Building communities where every mind belongs by connecting the people and systems families already rely on.',
  },
];

const partnerRoles = [
  { title: 'Families & Self-Advocates', text: 'Share lived experience and help shape the founding offer.' },
  { title: 'Educators & Clinicians', text: 'Identify practical gaps, review resources, and join the trusted network.' },
  { title: 'Community Organizations', text: 'Co-host listening sessions, learning events, and inclusive experiences.' },
  { title: 'Employers', text: 'Contribute insight, pilot practical inclusion training, and create pathways to opportunity.' },
  {
    title: 'Advisors & Future Board Members',
    text: 'Strengthen governance, finance, legal, program, and growth decisions.',
  },
  { title: 'Sponsors, Donors & Funders', text: 'Support access, pilots, measurement, and responsible capacity building.' },
];

export default function Approach() {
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
        <section className="relative w-full pt-40 pb-16">
          <div className="mosaic-blob w-[380px] h-[380px] bg-mosaic-purple -top-24 -left-24" />
          <div className="mosaic-blob w-[300px] h-[300px] bg-mosaic-orange top-10 -right-16" />
          <div className="relative z-10 w-full px-6 lg:px-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-mosaic-orange" />
              <span className="text-mosaic-orange font-display text-sm font-bold tracking-[0.3em] uppercase">
                Our Approach
              </span>
              <div className="w-12 h-[2px] bg-mosaic-orange" />
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-mosaic-purple mb-6 leading-tight max-w-4xl mx-auto">
              Building the connective tissue our communities have been missing.
            </h1>
            <p className="text-mosaic-charcoal/60 text-lg max-w-2xl mx-auto leading-relaxed">
              When a family faces a diagnosis, school challenge, or transition, they should know where to
              turn — and receive clarity, connection, and a place to start.
            </p>
          </div>
        </section>

        {/* One Place. One Plan. One Community. */}
        <section className="w-full px-6 lg:px-12">
          <div className="max-w-4xl mx-auto bg-mosaic-purple rounded-3xl py-6 px-8 text-center">
            <p className="text-white font-display text-lg md:text-2xl font-bold tracking-[0.15em] uppercase">
              One Place. One Plan. One Community.
            </p>
          </div>
        </section>

        {/* Why This Matters */}
        <section className="w-full px-6 lg:px-12 pt-16 pb-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-display text-2xl md:text-3xl text-mosaic-purple leading-snug mb-4">
              The world does not lack caring people. It lacks connected systems.
            </p>
            <p className="text-mosaic-charcoal/60 leading-relaxed">
              Families should not have to become experts in healthcare, education, government funding,
              recreation, employment, and advocacy simply to help their children thrive. Professionals
              should not work in isolation. Schools should not have to solve inclusion alone. Employers
              should not have to guess how to build welcoming workplaces. Communities should not leave
              belonging to chance.
            </p>
          </div>
        </section>

        {/* The Gap and the Answer */}
        <section ref={sectionRef} className="w-full px-6 lg:px-12 py-20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12 animate-in">
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mb-4">
                The Gap — and the Answer
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="animate-in relative overflow-hidden bg-white rounded-2xl p-8 border-l-4 border-mosaic-orange">
                <img
                  src="/images/logo-mark.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute -top-4 -right-4 w-24 h-24 object-contain opacity-[0.07] pointer-events-none select-none"
                />
                <h3 className="font-display text-xs font-bold tracking-[0.25em] uppercase text-mosaic-orange mb-4">
                  The Reality Today
                </h3>
                <p className="text-mosaic-charcoal/70 leading-relaxed">
                  Families navigate therapists, schools, physicians, funding systems, recreation, and
                  community programs largely on their own. Excellent services exist — but they remain
                  disconnected. Each professional may contribute an important piece, yet parents are left to
                  act as researcher, coordinator, advocate, and project manager.
                </p>
              </div>
              <div className="animate-in relative overflow-hidden bg-white rounded-2xl p-8 border-l-4 border-mosaic-green">
                <img
                  src="/images/logo-mark.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute -top-4 -right-4 w-24 h-24 object-contain opacity-[0.07] pointer-events-none select-none"
                />
                <h3 className="font-display text-xs font-bold tracking-[0.25em] uppercase text-mosaic-green mb-4">
                  What THM Is Building
                </h3>
                <p className="text-mosaic-charcoal/70 leading-relaxed">
                  A trusted ecosystem that gives families navigation, education, peer community, and warm
                  introductions — while helping professionals and organizations work better together.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How the Gap Shows Up */}
        <section className="w-full px-6 lg:px-12 pb-20">
          <div className="max-w-4xl mx-auto">
            <p className="text-mosaic-charcoal/70 text-lg leading-relaxed mb-8 text-center">
              The need is not simply for more services. It is for coordination, clarity, and trusted
              connection. Support systems often resemble disconnected islands — one assessment leads to
              another referral, one recommendation leads to another waitlist, one transition creates
              another period of uncertainty.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {gapSigns.map((sign) => (
                <div key={sign} className="flex items-start gap-3 bg-white rounded-xl p-5 border border-mosaic-purple/5">
                  <span className="w-2 h-2 rounded-full bg-mosaic-orange mt-2 shrink-0" />
                  <p className="text-mosaic-charcoal/70 text-sm leading-relaxed">{sign}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What Makes Us Different */}
        <section className="w-full px-6 lg:px-12 py-20 bg-white">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mb-6">
              What Makes The Human Mosaic Different
            </h2>
            <p className="text-mosaic-charcoal/70 text-lg max-w-3xl mx-auto leading-relaxed mb-16">
              We are not another therapy clinic, school program, or single-issue nonprofit. We are the
              connector — the layer that makes every existing service work better, together.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {differentiators.map((d) => (
                <div
                  key={d.title}
                  className="relative overflow-hidden bg-mosaic-cream rounded-2xl p-8 border border-mosaic-purple/5 hover:border-mosaic-orange/30 transition-all duration-300 group"
                >
                  <img
                    src="/images/logo-mark.png"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="absolute -bottom-6 -right-6 w-28 h-28 object-contain opacity-[0.06] pointer-events-none select-none"
                  />
                  <div className="w-14 h-14 rounded-full bg-mosaic-purple flex items-center justify-center mb-6 mx-auto group-hover:bg-mosaic-orange transition-colors">
                    <d.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-mosaic-purple mb-3">{d.title}</h3>
                  <p className="text-mosaic-charcoal/60 text-sm leading-relaxed">{d.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Theory of Change */}
        <section className="w-full px-6 lg:px-12 py-20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mb-4">
                Theory of Change
              </h2>
              <p className="text-mosaic-charcoal/70 text-lg max-w-3xl mx-auto leading-relaxed">
                THM's position is durable because it does not require out-competing existing services. A
                connector strengthens a clinic, school, or employer by sending better-prepared families,
                improving information flow, and creating partnership opportunities.
              </p>
            </div>
            <div className="overflow-x-auto">
              <div className="min-w-[640px] bg-white rounded-2xl border border-mosaic-purple/5 overflow-hidden">
                <div className="grid grid-cols-3 bg-mosaic-purple text-white">
                  <div className="p-5 font-display text-xs font-bold uppercase tracking-wide">If THM connects…</div>
                  <div className="p-5 font-display text-xs font-bold uppercase tracking-wide border-l border-white/10">
                    Then people experience…
                  </div>
                  <div className="p-5 font-display text-xs font-bold uppercase tracking-wide border-l border-white/10">
                    So communities achieve…
                  </div>
                </div>
                {theoryRows.map((row, i) => (
                  <div key={row[0]} className={`grid grid-cols-3 ${i % 2 === 1 ? 'bg-mosaic-cream/60' : ''}`}>
                    <div className="p-5 text-mosaic-charcoal/70 text-sm leading-relaxed">{row[0]}</div>
                    <div className="p-5 text-mosaic-charcoal/70 text-sm leading-relaxed border-l border-mosaic-purple/5">
                      {row[1]}
                    </div>
                    <div className="p-5 text-mosaic-charcoal/70 text-sm leading-relaxed border-l border-mosaic-purple/5">
                      {row[2]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Moat */}
        <section className="w-full px-6 lg:px-12 py-16 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-mosaic-charcoal/60 leading-relaxed mb-6">
              A fair question for any funder, partner, or board member to ask: why does this organization
              need to exist, when therapists, schools, and nonprofits already do? The honest answer is that
              THM isn't competing with any of them — we're building the connective tissue between all of
              them, the thing that turns a collection of excellent, disconnected services into one coherent
              path for a family.
            </p>
            <p className="font-display text-xl md:text-2xl text-mosaic-purple italic leading-snug">
              "You already have the people who care. What's been missing is the thing that connects them."
            </p>
          </div>
        </section>

        {/* Launch Focus */}
        <section className="w-full px-6 lg:px-12 py-20 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mb-4">
                Launch Focus
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {launchFocus.map((item) => (
                <div key={item.title} className="relative overflow-hidden bg-mosaic-cream rounded-2xl p-6 border border-mosaic-purple/5">
                  <img
                    src="/images/logo-mark.png"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="absolute -top-5 -right-5 w-20 h-20 object-contain opacity-[0.07] pointer-events-none select-none"
                  />
                  <h3 className="font-display text-sm font-bold tracking-[0.15em] uppercase text-mosaic-orange mb-2">
                    {item.title}
                  </h3>
                  <p className="text-mosaic-charcoal/70 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How We Begin */}
        <section className="w-full px-6 lg:px-12 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mb-4">
                How We Begin
              </h2>
            </div>
            <div className="space-y-5">
              {beginSteps.map((text, i) => (
                <div key={text} className="flex items-start gap-5 bg-white rounded-2xl p-6 border border-mosaic-purple/5">
                  <div className="w-9 h-9 rounded-full bg-mosaic-orange flex items-center justify-center shrink-0">
                    <span className="text-white text-sm font-bold">{i + 1}</span>
                  </div>
                  <p className="text-mosaic-charcoal/70 leading-relaxed pt-1">{text}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-mosaic-purple font-display text-lg md:text-xl italic leading-relaxed mt-12 max-w-2xl mx-auto">
              "A future where families experience confidence instead of confusion — and every
              neurodivergent person can participate fully in school, work, relationships, recreation, and
              community life."
            </p>
          </div>
        </section>

        {/* What Success Looks Like */}
        <section className="w-full px-6 lg:px-12 py-20 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-mosaic-orange font-display text-sm font-bold tracking-[0.3em] uppercase">
              What Success Looks Like
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-mosaic-purple mt-4 mb-8">
              One family, one school, one workplace at a time
            </h2>
            <div className="space-y-4 text-mosaic-charcoal/70 text-lg leading-relaxed text-left">
              <p>One day, a family receives a diagnosis. Instead of fear, they know exactly where to turn.</p>
              <p>
                A teacher has practical tools and trusted partners. An occupational therapist collaborates
                seamlessly with the school. An employer confidently welcomes neurodivergent talent. A
                teenager finds meaningful friendships and purposeful work. A parent no longer feels alone.
              </p>
              <p>
                That is success. Not because every challenge disappears. But because no one has to face
                those challenges in isolation.
              </p>
            </div>
          </div>
        </section>

        {/* Where Partners Can Help */}
        <section className="w-full px-6 lg:px-12 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-mosaic-purple mb-4">
                Where Partners Can Help Now
              </h2>
              <p className="text-mosaic-charcoal/70 text-lg max-w-3xl mx-auto leading-relaxed">
                THM is beginning with a focused, testable model: listen deeply, launch a founding family
                membership, connect a trusted regional network, measure what changes, and expand only when
                the evidence supports the next step.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {partnerRoles.map((role) => (
                <div key={role.title} className="relative overflow-hidden bg-white rounded-2xl p-6 border border-mosaic-purple/5">
                  <img
                    src="/images/logo-mark.png"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="absolute -bottom-5 -right-5 w-20 h-20 object-contain opacity-[0.06] pointer-events-none select-none"
                  />
                  <h3 className="font-display text-lg font-semibold text-mosaic-purple mb-2">{role.title}</h3>
                  <p className="text-mosaic-charcoal/60 text-sm leading-relaxed">{role.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Question Behind Every Decision */}
        <section className="w-full px-6 lg:px-12 pb-20">
          <div className="max-w-3xl mx-auto text-center bg-white rounded-2xl p-10 border border-dashed border-mosaic-purple/20">
            <span className="text-mosaic-orange font-display text-xs font-bold tracking-[0.3em] uppercase">
              The Question Behind Every Decision
            </span>
            <p className="font-display text-2xl md:text-3xl text-mosaic-purple leading-snug mt-4">
              Will this help build a community where neurodivergent people can fully belong, participate,
              and thrive?
            </p>
            <p className="text-mosaic-charcoal/60 leading-relaxed mt-4">
              If the answer is yes, we move forward. If the answer is no, we choose another path.
            </p>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="w-full px-6 lg:px-12 pb-24">
          <div className="max-w-4xl mx-auto text-center bg-mosaic-purple rounded-3xl p-10 md:p-14">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-4">
              Help Build What Families Have Been Missing.
            </h2>
            <p className="text-white/70 mb-8 leading-relaxed max-w-xl mx-auto">
              The Human Mosaic is not simply an organization. It is a commitment born from one family's
              journey through grief, uncertainty, learning, and hope — a commitment to make the path
              clearer for the families who come after us.
            </p>
            <Link
              to="/waitlist"
              className="inline-flex items-center justify-center gap-2 bg-mosaic-orange hover:bg-mosaic-orange-light text-white px-8 py-4 rounded-full font-display text-sm font-bold tracking-wide transition-all duration-300 hover:scale-105"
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
