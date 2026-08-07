import { Heart, Handshake, Users, Puzzle, Sprout, type LucideIcon } from 'lucide-react';

export interface MissionValue {
  icon: LucideIcon;
  title: string;
  description: string;
  detail: string;
}

export const MISSION_STATEMENT =
  "We exist to build communities where neurodivergent individuals and families are understood, supported, connected, and empowered to thrive. Our work is rooted in one simple belief: belonging should never depend on how someone's brain works.";

export const VISION_STATEMENT =
  "We envision a future where every neurodivergent person has the opportunity to participate fully in school, work, relationships, recreation, and community life. A future where families experience confidence instead of confusion. Where educators feel equipped rather than overwhelmed. Where employers recognize strengths before limitations. Where communities are intentionally designed for inclusion — not retrofitted after barriers appear. A future where every mind belongs.";

export const PHILOSOPHY_STATEMENT =
  "We believe neurodiversity is a natural part of humanity. We reject the idea that people need to be fixed in order to belong. We believe environments can evolve. Communities can learn. Systems can improve. Support can be coordinated. Belonging can become intentional. When communities become more inclusive for neurodivergent individuals, they become better communities for everyone. A mosaic is beautiful because of its distinct, uneven, individually shaped pieces — not despite them. Every piece matters to the whole image, and no piece is asked to look like the one beside it in order to belong.";

export const LANGUAGE_NOTE =
  "Language around neurodivergence continues to evolve, and people who identify as neurodivergent hold a range of views on preferred terminology. THM uses identity-first and person-first language interchangeably, and encourages families, partners, and staff to follow the preference of the individual or family in front of them rather than a fixed house style. THM avoids deficit-based language in favor of language that describes difference without implying something broken needs fixing.";

export const MISSION_VALUES: MissionValue[] = [
  {
    icon: Heart,
    title: 'Belonging Before Compliance',
    description: 'We measure success by belonging — not policy checkboxes.',
    detail:
      'We measure success by whether people feel they truly belong — not merely whether a policy or accommodation checkbox has been completed.',
  },
  {
    icon: Handshake,
    title: 'Connection Over Competition',
    description: 'We build bridges between existing services, not competitors to them.',
    detail:
      'We build bridges between existing services rather than competing with the professionals and organizations already doing excellent work.',
  },
  {
    icon: Users,
    title: 'Families at the Center',
    description: "Every program starts with families' lived reality.",
    detail:
      'Every program is designed around the lived reality of families first, then extended outward to schools, employers, and systems.',
  },
  {
    icon: Puzzle,
    title: 'Dignity in Every Interaction',
    description: 'Families are the experts on their own experience — always.',
    detail:
      'Neurodivergent individuals and their families are treated as the experts on their own experience, never as problems to be managed.',
  },
  {
    icon: Sprout,
    title: 'Evidence-Informed, Never Evidence-Bound',
    description: 'Grounded in research, guided by what actually helps.',
    detail:
      'We draw on research and professional expertise while staying grounded in what families tell us actually helps in daily life.',
  },
];
