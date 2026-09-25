"use client";

import React from "react";
import Link from "next/link";
import Container from "@/components/Container";

export default function AboutCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0A0C0F] via-[#060709] to-[#060709] py-24 sm:py-28 md:py-32 text-offwhite">
      {/* Ambient Warm Golden Core Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-oil-gold/[0.06] blur-[150px]"
      />

      <Container className="relative z-10 flex flex-col items-center text-center">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-oil-gold font-semibold">
          PARTNER WITH KENZOIL
        </span>

        <h2 className="mt-4 font-sans font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase tracking-[-0.035em] text-offwhite max-w-3xl leading-[1.02]">
          LET&apos;S BUILD WHAT MOVES.
        </h2>

        <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-offwhite/80 font-normal">
          Talk to our technical team about your automotive fleet or industrial lubrication requirements. We engineer dependable fluid protection tailored to your exact operating conditions.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-xs bg-oil-gold px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#060709] shadow-[0_12px_28px_-6px_rgba(217,138,61,0.4)] transition-all hover:bg-oil-gold-light hover:shadow-[0_16px_36px_-4px_rgba(217,138,61,0.6)]"
          >
            <span>Explore Formulations</span>
            <span
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xs border border-white/15 bg-white/[0.03] px-8 py-4 font-mono text-xs uppercase tracking-wider text-offwhite backdrop-blur-xs transition-all hover:border-white/30 hover:bg-white/[0.08]"
          >
            Request a Quote
          </Link>
        </div>

        <p className="mt-8 font-mono text-xs text-offwhite/40 uppercase tracking-widest">
          COMMERCIAL SUPPLY // TECHNICAL CONSULTATION // BULK BLENDING
        </p>
      </Container>
    </section>
  );
}
