"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/Container";

export default function AboutHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex flex-col justify-center overflow-hidden bg-[#060709] text-offwhite border-b border-white/[0.08] pt-32 pb-16 sm:pt-36 sm:pb-20 md:pt-40 md:pb-24 min-h-[480px] md:min-h-[560px]">
      {/* Background Cinematic Visual with Dark Industrial Overlay */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/images/about/about-hero-gears.jpg"
          alt="Heavy Industrial Gears with Lubrication Film"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40 scale-105"
        />
        {/* Deep Industrial Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060709]/80 via-[#0A0C0F]/75 to-[#0A0C0F]" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#0A0C0F]/50 to-[#0A0C0F]" />

        {/* Ambient Warm Amber Light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 h-[550px] w-[550px] rounded-full bg-oil-gold/[0.07] blur-[140px]"
        />

        {/* Micro Engineering Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <Container className="relative z-10 flex flex-col items-start text-left">
        {/* Eyebrow Technical Tag */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 sm:mb-8"
        >
          <span className="inline-flex items-center gap-2 rounded-xs border border-white/12 bg-[#161B24]/80 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-oil-gold backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-oil-gold animate-pulse" />
            ABOUT KENZOIL
          </span>
        </motion.div>

        {/* Master Headline */}
        <div className="overflow-hidden py-1 max-w-5xl">
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans font-bold text-offwhite tracking-[-0.035em] uppercase leading-[0.96] text-4xl sm:text-6xl md:text-7xl lg:text-8xl select-none"
          >
            ENGINEERED FOR WHAT MOVES THE WORLD.
          </motion.h1>
        </div>

        {/* Editorial Subheading */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-2xl text-base sm:text-xl leading-relaxed text-offwhite/80 font-normal"
        >
          From heavy commercial transport fleets to high-velocity plant machinery, KenzOil formulates and manufactures severe-duty lubrication solutions engineered to sustain laminar film strength, eliminate friction, and protect the vital machinery of modern industry.
        </motion.p>

        {/* Technical Domain Badges */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-offwhite/50"
        >
          <span className="border-l border-oil-gold pl-2.5 text-offwhite/75">Automotive Lubricants</span>
          <span className="text-white/20">•</span>
          <span className="text-offwhite/75">Industrial Oils</span>
          <span className="text-white/20">•</span>
          <span className="text-offwhite/75">High-Pressure Greases</span>
          <span className="text-white/20">•</span>
          <span className="text-offwhite/75">Specialty Formulations</span>
        </motion.div>
      </Container>
    </section>
  );
}
