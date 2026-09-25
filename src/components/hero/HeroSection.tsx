"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import Container from "@/components/Container";

const IndustrialWorld3D = dynamic(() => import("./IndustrialWorld3D"), {
  ssr: false,
});

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  // Scroll progress for cinematic parallax fade into next section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.55], [0, -32]);
  const worldOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#07090D] flex flex-col justify-between pt-20 pb-6 sm:pt-24 sm:pb-8 md:pt-26 md:pb-10"
      aria-label="Kenzoil Industrial Lubrication Facility"
    >
      {/* ===================================================================== */}
      {/* 1. THREE.JS 3D ISOMETRIC INDUSTRIAL LUBRICATION WORLD                 */}
      {/* ===================================================================== */}
      <motion.div
        style={{ opacity: worldOpacity }}
        className="absolute inset-0 z-0 pointer-events-auto"
      >
        <IndustrialWorld3D />
      </motion.div>

      {/* ===================================================================== */}
      {/* 2. RESTRAINED CORNER VIGNETTE & AMBIENT TRANSITION                    */}
      {/* Soft gradient protects tagline readability without hiding the factory */}
      {/* ===================================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
      >
        {/* Localized upper-left soft vignette to lift tagline off background */}
        <div className="absolute top-0 left-0 w-full sm:w-2/3 md:w-1/2 h-3/5 bg-[radial-gradient(ellipse_at_top_left,_rgba(7,9,13,0.85)_0%,_rgba(7,9,13,0.45)_50%,_transparent_80%)]" />

        {/* Top subtle fade from navbar */}
        <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#07090D] via-[#07090D]/60 to-transparent" />

        {/* Bottom smooth transition into OUR PRODUCTS section */}
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#0A0C0F] via-[#0A0C0F]/70 to-transparent" />

        {/* Subtle amber refraction aura on left */}
        <div className="absolute top-1/3 left-8 h-80 w-80 rounded-full bg-amber-500/[0.035] blur-[120px]" />
      </div>

      {/* ===================================================================== */}
      {/* 3. HERO EDITORIAL STATEMENT: MINIMAL, POWERFUL, CONFIDENT             */}
      {/* ===================================================================== */}
      <Container className="relative z-20 w-full mt-2 sm:mt-4 md:mt-6 mb-auto">
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="max-w-lg lg:max-w-xl text-left"
        >
          {/* Master Tagline: Bold Editorial Typography Sitting Confidently Above Factory */}
          <h1 className="font-sans font-black text-offwhite tracking-[-0.035em] uppercase leading-[0.92] text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] select-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
            <span>KEEP MOVING.</span>
            <br />
            <span className="text-oil-gold">STAY AHEAD.</span>
          </h1>

          {/* Single Subtle Exploration Action (Refined, Does Not Compete With 3D World) */}
          <div className="mt-6 flex items-center">
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-charcoal/60 px-5 py-2.5 backdrop-blur-md shadow-[0_8px_20px_-4px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-oil-gold/60 hover:bg-charcoal/80 cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-oil-gold shadow-[0_0_8px_#D98A3D] transition-transform duration-300 group-hover:scale-125" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-offwhite transition-colors duration-300 group-hover:text-white">
                Explore Formulations
              </span>
              <span
                className="font-mono text-xs text-oil-gold transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>
        </motion.div>
      </Container>

      {/* ===================================================================== */}
      {/* 4. MINIMAL BASELINE SCROLL PROMPT (NO FAKE TELEMETRY / NO CLUTTER)     */}
      {/* ===================================================================== */}
      <Container className="relative z-20 w-full mt-6">
        <motion.div
          style={{ opacity: contentOpacity }}
          className="flex items-center justify-between pt-4 border-t border-white/[0.06]"
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-offwhite/40 select-none">
            KENZOIL INDUSTRIAL
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-offwhite/45 select-none">
            <span>SCROLL</span>
            <div className="flex h-4 w-3 justify-center rounded-full border border-white/20 p-0.5">
              <span className="h-1 w-0.5 rounded-full bg-oil-gold animate-bounce" />
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

