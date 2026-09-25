"use client";

import React from "react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

const trustPillars = [
  {
    tag: "RELATIONSHIP FIRST",
    title: "Dedicated Customer Focus",
    description:
      "We operate as a customer-caring partner. Rather than treating lubrication as a commodity transaction, we build lasting commercial relationships rooted in technical support, responsiveness, and genuine operational care.",
  },
  {
    tag: "MOLECULAR INTEGRITY",
    title: "Rigid Quality Standards",
    description:
      "Every batch is blended with high-purity virgin base stocks and laboratory-verified additive packages to ensure exact kinematic viscosity and thermal shear defense under demanding conditions.",
  },
  {
    tag: "FIELD TESTED",
    title: "Severe-Duty Performance",
    description:
      "Formulated specifically for the challenging environmental heat, heavy shock loads, and high particulate conditions common across Indian highways, transport routes, and industrial facilities.",
  },
  {
    tag: "ECONOMIC INTEGRITY",
    title: "Honest, Fair Pricing",
    description:
      "By maintaining disciplined, efficient manufacturing and direct relationship-building, we deliver world-class fluid performance at an honest, commercially sustainable price point.",
  },
];

export default function AboutWhyTrust() {
  return (
    <section className="relative bg-[#0A0C0F] text-offwhite border-b border-white/[0.08] py-20 sm:py-24 md:py-28">
      <Container>
        <SectionHeading title="WHY KENZOIL" />

        <div className="mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-offwhite/75 font-normal">
          <p>
            Industrial trust is earned where metal meets metal under heat and pressure. Here is why transport fleet managers and industrial plant engineers partner with KenzOil.
          </p>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {trustPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col justify-between p-6 sm:p-8 rounded-xs bg-[#11141A]/70 border border-white/[0.06] transition-all duration-300 hover:border-white/15 hover:bg-[#161B24]/80 hover:-translate-y-1 shadow-[0_12px_24px_-8px_rgba(0,0,0,0.7)]"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-oil-gold font-semibold">
                  {pillar.tag}
                </span>

                <h3 className="mt-4 font-sans font-bold text-xl text-offwhite tracking-tight leading-snug">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-offwhite/75 font-normal">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-oil-gold" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-offwhite/40">
                  Verified Standard
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
