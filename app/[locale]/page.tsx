import Hero from '@/components/sections/Hero';
import MissionStrip from '@/components/sections/MissionStrip';
import ServicesSection from '@/components/sections/ServicesSection';
import WhoWeWorkWith from '@/components/sections/WhoWeWorkWith';
import ManifestoStrip from '@/components/sections/ManifestoStrip';
import CollaborationCTA from '@/components/sections/CollaborationCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <MissionStrip />
      <ServicesSection />
      <WhoWeWorkWith />
      <ManifestoStrip />
      <CollaborationCTA />
    </>
  );
}
