import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutIntroduction from "@/components/about/AboutIntroduction";
import AboutPhilosophy from "@/components/about/AboutPhilosophy";
import AboutMissionVision from "@/components/about/AboutMissionVision";
import AboutVisualBreak from "@/components/about/AboutVisualBreak";
import AboutLeadership from "@/components/about/AboutLeadership";
import AboutJourney from "@/components/about/AboutJourney";
import AboutWhyTrust from "@/components/about/AboutWhyTrust";
import AboutCTA from "@/components/about/AboutCTA";

export const metadata: Metadata = {
  title: "About Us | KenzOil Lubricants",
  description:
    "Discover KenzOil Lubes — a relation-driven lubrication manufacturer dedicated to producing high-performance automotive lubricants, industrial oils, and heavy-duty greases.",
};

export default function AboutPage() {
  return (
    <div className="w-full bg-[#0A0C0F] text-offwhite selection:bg-oil-gold/30 selection:text-offwhite">
      {/* 1. Cinematic Hero */}
      <AboutHero />

      {/* 2. Introduction: Who We Are */}
      <AboutIntroduction />

      {/* 3. Belief & Philosophy: 4-Part Principle System */}
      <AboutPhilosophy />

      {/* 4. Purpose & Ambition: Mission & Vision */}
      <AboutMissionVision />

      {/* 5. Cinematic Industrial Visual Break */}
      <AboutVisualBreak />

      {/* 6 & 7. Leadership: The People Behind KenzOil, Founder's Note & Leadership Note */}
      <AboutLeadership />

      {/* 8. Heritage & Development: The KenzOil Journey */}
      <AboutJourney />

      {/* 9. Brand Trust: Why KenzOil */}
      <AboutWhyTrust />

      {/* 10. Direct Call to Action */}
      <AboutCTA />
    </div>
  );
}
