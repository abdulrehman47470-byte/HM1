import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MosaicScrollHero from '@/sections/MosaicScrollHero';
import MissionSection from '@/sections/MissionSection';
import BelongingSection from '@/sections/BelongingSection';
import FounderTeaserSection from '@/sections/FounderTeaserSection';
import FoundingMemberSection from '@/sections/FoundingMemberSection';
import WaitlistSection from '@/sections/WaitlistSection';

export default function Home() {
  return (
    <div className="bg-mosaic-cream">
      <Navbar />
      <main>
        <MosaicScrollHero />
        <MissionSection />
        <BelongingSection />
        <FounderTeaserSection />
        <FoundingMemberSection />
        <WaitlistSection />
      </main>
      <Footer />
    </div>
  );
}
