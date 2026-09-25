"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/Container";

export default function ContactVisualBreak() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative w-full h-[360px] sm:h-[420px] md:h-[480px] overflow-hidden bg-[#060709] border-b border-white/[0.08] flex items-center justify-center">
      {/* Background Industrial Photography */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/images/contact/contact-visual-break.jpg"
          alt="Heavy Industrial Bevel Gears and Turbine with Lubrication Coating"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-45 scale-105"
        />
        {/* Cinematic Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C0F] via-transparent to-[#0A0C0F]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0C0F]/80 via-transparent to-[#0A0C0F]/80" />

        {/* Ambient Amber Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[600px] rounded-full bg-oil-gold/[0.08] blur-[130px]"
        />

        {/* Technical Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <Container className="relative z-10 text-center flex flex-col items-center">
        {/* Telemetry Tag */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-oil-gold font-semibold">
            KENZOIL INDUSTRIAL TECHNICAL FLUIDS // ANKLESHWAR &amp; PANOLI
          </span>
        </motion.div>

        {/* Single Bold Statement */}
        <motion.h2
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans font-black tracking-[-0.03em] uppercase leading-[0.95] text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-offwhite max-w-4xl select-none"
        >
          ENGINEERED FOR
          <br />
          WHAT MOVES.
        </motion.h2>
      </Container>
    </section>
  );
}
