"use client";

import React from "react";
import Image from "next/image";
import Container from "@/components/Container";

export default function AboutVisualBreak() {
  return (
    <section className="relative w-full bg-[#060709] border-b border-white/[0.08] py-16 sm:py-20 overflow-hidden">
      <Container>
        <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-xs border border-white/[0.08] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.9)]">
          <Image
            src="/images/about/about-facility.jpg"
            alt="KenzOil Precision Lubrication Facility and High-Pressure Blending Manifold"
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover object-center transition-transform duration-1000 ease-out hover:scale-102"
          />

          {/* Cinematic Vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060709]/80 via-transparent to-black/30" />

          {/* Industrial Telemetry Overlay Tag */}
          <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 z-10 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-xs border border-white/15 bg-[#060709]/85 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-oil-gold backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-oil-gold animate-pulse" />
              PRECISION BLENDING ARCHITECTURE
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-wider text-offwhite/50">
              HYDRODYNAMIC SYNTHESIS & RIGID QUALITY CONTROL
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
