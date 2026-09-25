"use client";

import React from "react";
import Image from "next/image";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

export default function AboutLeadership() {
  return (
    <section className="relative bg-[#0A0C0F] text-offwhite border-b border-white/[0.08] py-20 sm:py-24 md:py-32">
      <Container>
        <SectionHeading title="THE PEOPLE BEHIND KENZOIL" />

        <div className="mt-14 sm:mt-20 space-y-24 sm:space-y-32">
          {/* ================================================================ */}
          {/* LEADER 01: MILAN KUMAR PATEL — FOUNDER & FOUNDER'S NOTE          */}
          {/* ================================================================ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Large Editorial Portrait (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] w-full max-w-[460px] mx-auto overflow-hidden rounded-xs bg-[#11141A] border border-white/[0.1] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.9)]">
                <Image
                  src="/images/leadership/milan-kumar-patel.png"
                  alt="Milan Kumar Patel - Founder, KenzOil Lubes"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 460px"
                  className="object-cover object-top filter contrast-[1.02]"
                  priority
                />

                {/* Controlled Dark Base Gradient for Text Grounding */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0C0F] via-transparent to-transparent opacity-80" />

                {/* Identity Overlay on Image Base */}
                <div className="absolute bottom-5 left-5 right-5 z-10">
                  <p className="font-sans font-bold text-xl sm:text-2xl text-offwhite tracking-tight uppercase">
                    Milan Kumar Patel
                  </p>
                  <p className="font-mono text-xs text-oil-gold uppercase tracking-[0.2em] mt-0.5">
                    Founder
                  </p>
                </div>
              </div>
            </div>

            {/* Founder's Note & Visionary Narrative (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-oil-gold" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-oil-gold font-semibold">
                  FOUNDER&apos;S NOTE
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl md:text-4xl text-offwhite leading-[1.16] font-normal">
                Lubrication is more than a product. It is the invisible reliability behind every machine and operation.
              </h3>

              {/* Brand-level note copy */}
              <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-offwhite/80 font-normal">
                <p>
                  At KenzOil, we believe lubrication is the foundation of operational certainty. Behind every heavy-duty haul across highways and every high-speed spindle in a production plant, the fluid film must hold without compromise.
                </p>
                <p>
                  Our focus has always been simple: understand the authentic thermal and physical demands of the machinery, engineer dependable formulas that withstand severe operational stress, and foster genuine, lasting relationships with the people who place their confidence in our products.
                </p>
                <p>
                  As KenzOil continues to evolve and advance its formulation capabilities, that founding commitment to quality, fair value, and personal integrity remains at the absolute center of our manufacturing philosophy.
                </p>
              </div>

              {/* Attribution */}
              <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col">
                <span className="font-sans font-semibold text-offwhite text-base">
                  Milan Kumar Patel
                </span>
                <span className="font-mono text-xs text-offwhite/50 uppercase tracking-wider mt-0.5">
                  Founder — Kenzoil Lubes
                </span>
              </div>
            </div>
          </div>

          {/* ================================================================ */}
          {/* LEADER 02: JALPA MILANKUMAR PATEL — CHAIRPERSON & LEADERSHIP NOTE*/}
          {/* ================================================================ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Leadership Note Copy (7 cols, ordered second on mobile, first on desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-offwhite/60" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-offwhite/75 font-semibold">
                  LEADERSHIP NOTE
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl md:text-4xl text-offwhite leading-[1.16] font-normal">
                Building a lasting industrial organization means cultivating enduring trust and shared accountability.
              </h3>

              {/* Leadership note copy */}
              <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-offwhite/80 font-normal">
                <p>
                  A sustainable business is not measured solely by barrel output, but by the depth of trust established with customers, supply partners, and employees over years of consistent delivery.
                </p>
                <p>
                  At KenzOil, we operate with a genuine customer-centric ethos. We consider the satisfaction and smooth operation of our clients as our prime responsibility. This accountability governs our rigorous batch testing, our transparent commercial dealings, and our focus on long-term relationships over short-term expediency.
                </p>
                <p>
                  Our ambition is to continue expanding with discipline, ensuring that every batch of automotive lubricant, industrial oil, and high-performance grease fulfills our promise of superior protection and honest service.
                </p>
              </div>

              {/* Attribution */}
              <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col">
                <span className="font-sans font-semibold text-offwhite text-base">
                  Jalpa MilanKumar Patel
                </span>
                <span className="font-mono text-xs text-offwhite/50 uppercase tracking-wider mt-0.5">
                  Chairperson — Kenzoil Lubes
                </span>
              </div>
            </div>

            {/* Large Editorial Portrait (5 cols, ordered first on mobile, second on desktop) */}
            <div className="order-1 lg:order-2 lg:col-span-5 relative">
              <div className="relative aspect-[3/4] w-full max-w-[460px] mx-auto overflow-hidden rounded-xs bg-[#11141A] border border-white/[0.1] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.9)]">
                <Image
                  src="/images/leadership/jalpa-milankumar-patel.jpg"
                  alt="Jalpa MilanKumar Patel - Chairperson, KenzOil Lubes"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 460px"
                  className="object-cover object-top filter contrast-[1.02]"
                />

                {/* Controlled Dark Base Gradient for Text Grounding */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0C0F] via-transparent to-transparent opacity-80" />

                {/* Identity Overlay on Image Base */}
                <div className="absolute bottom-5 left-5 right-5 z-10">
                  <p className="font-sans font-bold text-xl sm:text-2xl text-offwhite tracking-tight uppercase">
                    Jalpa MilanKumar Patel
                  </p>
                  <p className="font-mono text-xs text-oil-gold uppercase tracking-[0.2em] mt-0.5">
                    Chairperson
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
