import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactEnquirySection from "@/components/contact/ContactEnquirySection";
import ContactDirectChannels from "@/components/contact/ContactDirectChannels";
import ContactLocations from "@/components/contact/ContactLocations";
import ContactMapBlock from "@/components/contact/ContactMapBlock";
import ContactVisualBreak from "@/components/contact/ContactVisualBreak";
import ContactCTA from "@/components/contact/ContactCTA";

export const metadata: Metadata = {
  title: "Contact Us | KenzOil Lubricants",
  description:
    "Connect with KenzOil Lubes for industrial and automotive lubricant requirements, custom technical specifications, and bulk commercial supply. Facilities in Panoli and Ankleshwar, Gujarat.",
};

export default function ContactPage() {
  return (
    <div className="w-full bg-[#0A0C0F] text-offwhite selection:bg-oil-gold/30 selection:text-offwhite">
      {/* 1. Cinematic Hero */}
      <ContactHero />

      {/* 2. Main Contact / Enquiry Experience */}
      <ContactEnquirySection />

      {/* 3. Direct Contact Channels */}
      <ContactDirectChannels />

      {/* 4. Office & Factory Locations + Opening Hours */}
      <ContactLocations />

      {/* 5. Geospatial Map / Location Visual */}
      <ContactMapBlock />

      {/* 6. Industrial Visual Break */}
      <ContactVisualBreak />

      {/* 7. Final Brand CTA */}
      <ContactCTA />
    </div>
  );
}
