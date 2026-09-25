"use client";

import React from "react";
import Link from "next/link";
import FadeUp from "@/components/motion/FadeUp";
import { Category } from "@/lib/products";

interface ConsultationCardProps {
  category: Category;
}

export default function ConsultationCard({ category }: ConsultationCardProps) {
  return (
    <FadeUp className="my-6">
      <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-gradient-to-br from-[#10141B] via-[#0B0E13] to-[#07090C] p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
        {/* Subtle Ambient Backing Glow */}
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-oil-gold/[0.04] blur-[100px] pointer-events-none"
        />

        <div className="relative z-10 max-w-3xl">
          {/* Header Metadata */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-oil-gold">
              CUSTOM SPECIFICATIONS
            </span>
          </div>

          <h3 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            {category.name}
          </h3>

          <p className="mt-2 text-sm sm:text-base font-normal text-oil-gold-light/90">
            {category.tagline}
          </p>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-offwhite/70">
            {category.description}
          </p>

          <div className="mt-6 rounded-lg border border-white/[0.06] bg-white/[0.02] p-4 sm:p-5">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-oil-gold/15 text-oil-gold">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.07a4.5 4.5 0 0 0 4.486-6.32l-3.27 3.27-1.414-1.414 3.27-3.27a4.5 4.5 0 0 0-6.32 4.486c.118.58.094 1.193-.07 1.743" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-sm text-white">
                  Bespoke Industrial Specification Program
                </h4>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-offwhite/60">
                  Formulation suite currently being scaled. KenzOil technical specialists provide custom viscosity blending, tailored extreme-pressure additive packages, and private trial batches engineered specifically for your factory machinery.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={`/contact?sector=${encodeURIComponent(category.slug)}`}
              className="inline-flex items-center gap-2 rounded-xs bg-oil-gold px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-charcoal hover:bg-oil-gold-light transition-all shadow-md"
            >
              <span>Request Formulation Specs</span>
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-xs border border-white/15 bg-white/[0.03] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-offwhite/80 hover:border-white/30 hover:text-white transition-all"
            >
              <span>Blending Standards</span>
            </Link>
          </div>
        </div>
      </div>
    </FadeUp>
  );
}
