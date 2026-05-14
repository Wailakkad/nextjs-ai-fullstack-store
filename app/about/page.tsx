import { AboutHero } from "@/components/about/AboutHero";
import { BrandStory } from "@/components/about/BrandStory";
import { MissionVision } from "@/components/about/MissionVision";
import { Craftsmanship } from "@/components/about/Craftsmanship";
import { ValuesSection } from "@/components/about/ValuesSection";
import { TeamSection } from "@/components/about/TeamSection";
import { FinalAboutCTA } from "@/components/about/FinalAboutCTA";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <BrandStory />
      <MissionVision />
      <Craftsmanship />
      <ValuesSection />
      <TeamSection />
      <FinalAboutCTA />
    </>
  );
}
