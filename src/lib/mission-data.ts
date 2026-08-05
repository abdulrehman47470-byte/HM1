import { Users, Heart, DoorOpen, Handshake, Puzzle, Sprout, type LucideIcon } from 'lucide-react';

export interface MissionValue {
  icon: LucideIcon;
  title: string;
  description: string;
  detail: string;
}

export const MISSION_STATEMENT =
  "The Human Mosaic exists to build community, support families, and create real opportunity — a place where connection, diversity, and growth aren't just values on a page, but the way we treat every person who walks through the door.";

export const MISSION_VALUES: MissionValue[] = [
  {
    icon: Users,
    title: 'Community',
    description: 'A place to belong, not just a place to visit.',
    detail:
      'We are building spaces — in person and online — where people find each other, show up for each other, and know they are not navigating life alone.',
  },
  {
    icon: Heart,
    title: 'Family',
    description: 'Supporting the people who hold everything together.',
    detail:
      'Families are the foundation of every community. We exist to lighten their load with resources, support, and a network that shows up when it matters.',
  },
  {
    icon: DoorOpen,
    title: 'Opportunity',
    description: 'Opening doors, not gatekeeping them.',
    detail:
      'From mentorship to access to resources, we are focused on creating real, tangible paths forward for the people and families we serve.',
  },
  {
    icon: Handshake,
    title: 'Connection',
    description: 'Every relationship is a piece of the mosaic.',
    detail:
      'We believe meaningful connection — between neighbors, generations, and communities — is what makes growth sustainable rather than fleeting.',
  },
  {
    icon: Puzzle,
    title: 'Diversity',
    description: 'Every mind, every background, every piece matters.',
    detail:
      'Like a mosaic, our strength comes from difference. We are building a community where every piece — every person — is essential to the whole picture.',
  },
  {
    icon: Sprout,
    title: 'Growth',
    description: 'Built to grow with the people it serves.',
    detail:
      'The Human Mosaic is designed to scale thoughtfully — growing our impact and our reach without losing the personal connection we started with.',
  },
];
