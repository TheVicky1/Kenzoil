"use client";

import React, { useState } from "react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

const principles = [
  {
    num: "01",
    title: "QUALITY",
    tagline: "Uncompromising Molecular Purity",
    description:
      "Rigorous formulation standards, certified base stock selection, and strict batch-to-batch quality control across every automotive and industrial barrel.",
  },
  {
    num: "02",
    title: "RELIABILITY",
    tagline: "Continuous Equipment Uptime",
    description:
      "Engineered to sustain film strength under severe thermal shear and extreme contact pressures, preventing catastrophic wear and unscheduled shutdowns.",
  },
  {
    num: "03",
    title: "INNOVATION",
    tagline: "Adaptive Engineering Science",
    description:
      "Constantly refining additive formulations to meet the evolving metallurgical requirements, higher operating temperatures, and severe loads of modern machinery.",
  },
  {
    num: "04",
    title: "PERFORMANCE",
    tagline: "Tangible Cost & Friction Defense",
    description:
      "Delivering measurable energy efficiency, extended drain intervals, and reduced component friction at a fair, commercially sustainable price point.",
  },
];

export default function AboutPhilosophy() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative bg-[#060709] text-offwhite border-b border-white/[0.08] py-20 sm:py-24 md:py-28">
      <Container>
        <SectionHeading title="OUR OPERATING PRINCIPLES" />

        <div className="mt-12 sm:mt-16 border-t border-white/[0.08]">
          {principles.map((item, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <div
                key={item.num}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative flex flex-col md:flex-row md:items-center justify-between py-10 sm:py-12 border-b border-white/[0.08] px-4 sm:px-6 transition-colors duration-300 ${
                  isHovered ? "bg-[#11141A]/50" : "bg-transparent"
                }`}
              >
                {/* Active Gold Left Accent */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-oil-gold transition-opacity duration-300 ${
                    isHovered ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Left: Index & Principle Name */}
                <div className="flex items-baseline gap-6 sm:gap-10">
                  <span
                    className={`font-mono text-3xl sm:text-4xl md:text-5xl font-black transition-colors duration-300 ${
                      isHovered ? "text-oil-gold" : "text-white/20"
                    }`}
                  >
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl tracking-[-0.03em] uppercase text-offwhite">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-oil-gold/80">
                      {item.tagline}
                    </p>
                  </div>
                </div>

                {/* Right: Short Supporting Line */}
                <div className="mt-4 md:mt-0 max-w-md md:text-right">
                  <p className="text-sm sm:text-base leading-relaxed text-offwhite/75 font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
