"use client";

import React from "react";
import Image from "next/image";
import Container from "@/components/Container";
import FadeUp from "@/components/motion/FadeUp";

export default function AboutHero() {
  return (
    <section className="relative w-full border-b border-white/[0.08] bg-[#060709] overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20 md:pt-40 md:pb-24 min-h-[460px] sm:min-h-[500px] md:min-h-[540px] flex flex-col justify-center">
      {/* Background Visual: Heavy Industrial Gears with Lubrication Film */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      >
        <Image
          src="/images/about/about-hero-facility.jpg"
          alt="Modern KenzOil Lubricant Blending Facility and Quality Control Laboratory"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55 scale-105"
        />
        {/* Layered Gradient Shield for text legibility with enhanced visual clarity */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060709]/45 via-[#0A0C0F]/50 to-[#0A0C0F]/90" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#0A0C0F]/35 to-[#0A0C0F]/85" />
        <div className="absolute -left-20 top-1/4 h-[500px] w-[500px] rounded-full bg-amber-500/[0.06] blur-[140px]" />
      </div>

      <Container className="relative z-10 text-center flex flex-col items-center">
        {/* Master Heading */}
        <FadeUp delay={0.06}>
          <h1 className="font-sans font-bold text-offwhite tracking-[-0.035em] uppercase leading-[0.96] text-4xl sm:text-6xl md:text-7xl lg:text-8xl select-none">
            ABOUT
          </h1>
        </FadeUp>

        {/* Short Supporting Line */}
        <FadeUp delay={0.12}>
          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-offwhite/80 font-normal">
            Learn about KenzOil’s commitment to severe-duty lubrication excellence and industrial innovation.
          </p>
        </FadeUp>
      </Container>
    </section>
  );
}
