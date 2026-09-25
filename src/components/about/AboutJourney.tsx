"use client";

import React from "react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

const milestones = [
  {
    phase: "PHASE 01",
    title: "Foundational Formulations & Automotive Focus",
    description:
      "Establishing relation-driven commercial supply, disciplined base-stock selection, and heavy-duty diesel engine oil formulations engineered for commercial transport fleets.",
  },
  {
    phase: "PHASE 02",
    title: "Industrial & Manufacturing Diversification",
    description:
      "Broadening manufacturing capabilities to include anti-wear hydraulic fluids, severe-duty industrial gear oils, and specialized machine lubricants for continuous plant operations.",
  },
  {
    phase: "PHASE 03",
    title: "High-Pressure Grease & Specialty Lubricants",
    description:
      "Synthesizing high-temperature, extreme-pressure roller bearing greases, metalworking cutting fluids, and specialty oils to provide complete single-source lubrication defense.",
  },
  {
    phase: "PHASE 04",
    title: "Customer-First Growth & Modern Expansion",
    description:
      "Deepening commercial relationships across Indian industrial hubs, advancing formula cost-efficiency, and setting new benchmarks for dependable, fair-priced lubrication.",
  },
];

export default function AboutJourney() {
  return (
    <section className="relative bg-[#060709] text-offwhite border-b border-white/[0.08] py-20 sm:py-24 md:py-28">
      <Container>
        <SectionHeading title="THE KENZOIL JOURNEY" />

        <div className="mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-offwhite/75 font-normal">
          <p>
            A disciplined evolution defined by technical integrity, customer care, and a consistent focus on keeping machines running reliably under heavy mechanical stress.
          </p>
        </div>

        {/* Milestone Progression Framework */}
        <div className="mt-14 sm:mt-18 relative">
          {/* Subtle Vertical Flow Conduit Line */}
          <div className="hidden md:block absolute left-8 top-6 bottom-6 w-[1px] bg-gradient-to-b from-oil-gold via-white/15 to-transparent" />

          <div className="space-y-10 sm:space-y-12">
            {milestones.map((milestone) => (
              <div
                key={milestone.phase}
                className="relative flex flex-col md:flex-row md:items-start gap-4 sm:gap-8 md:pl-16 group"
              >
                {/* Node Indicator */}
                <div className="hidden md:flex absolute left-[30px] top-1.5 h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-[#060709] border border-oil-gold">
                  <span className="h-1.5 w-1.5 rounded-full bg-oil-gold transition-transform group-hover:scale-125" />
                </div>

                {/* Phase Pill */}
                <div className="md:w-36 shrink-0">
                  <span className="inline-block rounded-xs border border-white/10 bg-[#11141A] px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-oil-gold">
                    {milestone.phase}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 rounded-xs bg-[#11141A]/50 border border-white/[0.06] p-6 sm:p-8 transition-colors duration-300 hover:border-white/15 hover:bg-[#161B24]/60">
                  <h3 className="font-sans font-bold text-xl sm:text-2xl tracking-tight text-offwhite">
                    {milestone.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-offwhite/75 font-normal">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Reserved Milestone Framework Footnote */}
          <div className="mt-12 md:pl-16">
            <div className="rounded-xs border border-white/[0.06] bg-[#0A0C0F] p-4 text-xs font-mono uppercase tracking-wider text-offwhite/50 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-oil-gold/60" />
              <span>Verified timeline records will be chronologically documented as company archives are formalized.</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
