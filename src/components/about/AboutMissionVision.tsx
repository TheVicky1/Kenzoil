"use client";

import React from "react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

export default function AboutMissionVision() {
  return (
    <section className="relative bg-[#0A0C0F] text-offwhite border-b border-white/[0.08] py-20 sm:py-24 md:py-28">
      <Container>
        <SectionHeading title="PURPOSE & AMBITION" />

        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Chapter 01: Mission */}
          <div className="relative flex flex-col justify-between p-8 sm:p-10 md:p-12 rounded-xs bg-[#11141A]/70 border border-white/[0.08] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.8)]">
            {/* Top Amber Accent Line */}
            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-oil-gold via-oil-gold/60 to-transparent" />

            <div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-oil-gold" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-oil-gold font-semibold">
                  CHAPTER 01 // MISSION
                </span>
              </div>

              <h3 className="mt-6 font-editorial text-2xl sm:text-3xl md:text-4xl text-offwhite leading-[1.18] font-normal">
                To honourably serve our customers by producing world-class lubricants at a fair price — with customer satisfaction as our prime duty.
              </h3>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <p className="text-sm sm:text-base leading-relaxed text-offwhite/75 font-normal">
                We believe premium lubrication should be accessible, honest, and technically resilient. Our responsibility is fulfilled when our products consistently preserve your machinery and earn your ongoing commercial trust.
              </p>
            </div>
          </div>

          {/* Chapter 02: Vision */}
          <div className="relative flex flex-col justify-between p-8 sm:p-10 md:p-12 rounded-xs bg-[#11141A]/70 border border-white/[0.08] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.8)]">
            {/* Top White/Grey Accent Line */}
            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-white/30 via-white/10 to-transparent" />

            <div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-offwhite/60" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-offwhite/75 font-semibold">
                  CHAPTER 02 // VISION
                </span>
              </div>

              <h3 className="mt-6 font-editorial text-2xl sm:text-3xl md:text-4xl text-offwhite leading-[1.18] font-normal">
                To build Kenzoil into an acknowledged benchmark brand of high-performance lubricants for automotive and industrial applications.
              </h3>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <p className="text-sm sm:text-base leading-relaxed text-offwhite/75 font-normal">
                Our vision is grounded in disciplined growth, continuous formula development, and deep customer alignment — proving our value across highways, transport networks, and heavy manufacturing facilities every day.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
