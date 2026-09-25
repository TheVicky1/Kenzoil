"use client";

import React from "react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

export default function AboutIntroduction() {
  return (
    <section className="relative bg-[#0A0C0F] text-offwhite border-b border-white/[0.08] py-20 sm:py-24 md:py-28">
      <Container>
        <SectionHeading title="WHO WE ARE" />

        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Column: Bold Editorial Positioning */}
          <div className="lg:col-span-5">
            <h3 className="font-editorial text-2xl sm:text-3xl md:text-4xl text-offwhite leading-[1.15] font-normal border-l-2 border-oil-gold pl-5 sm:pl-6">
              A relation-driven lubrication manufacturer dedicated to severe-duty mechanical protection.
            </h3>

            <div className="mt-8 pl-5 sm:pl-6 space-y-3 font-mono text-xs uppercase tracking-wider text-offwhite/50">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-oil-gold" />
                <span>Primary Lubricant Manufacturer</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-oil-gold" />
                <span>Heavy-Duty Grease Supplier</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-oil-gold" />
                <span>Relation-Building Organization</span>
              </div>
            </div>
          </div>

          {/* Right Column: Polished Narrative */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg leading-relaxed text-offwhite/80 font-normal">
            <p>
              Kenzoil Lubes is an Indian manufacturer of premium industrial and automotive lubricant oils, and an established supplier of specialized greases. Built on qualified, hands-on experience within the lubricant sector, we formulate solutions engineered specifically to address demanding friction, heat, and load requirements across commercial fleets and industrial facilities.
            </p>
            <p>
              We view lubrication not merely as a commodity, but as a critical partnership. Operating with a customer-centric approach, our team focuses on developing premium-quality, cost-efficient formulations that safeguard critical machinery, prevent unexpected downtime, and foster enduring commercial relationships.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
