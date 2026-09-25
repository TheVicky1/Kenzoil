"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/Container";

export default function ContactCTA() {
  const prefersReducedMotion = useReducedMotion();

  const handleScrollToEnquiry = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("enquiry-desk");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative py-28 sm:py-36 bg-[#0A0C0F] text-offwhite border-b border-white/[0.08] overflow-hidden">
      {/* Background Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
      >
        <div className="h-[450px] w-[750px] rounded-full bg-oil-gold/[0.04] blur-[150px]" />
      </div>

      <Container className="relative z-10 text-center flex flex-col items-center">
        {/* Eyebrow */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-oil-gold font-semibold">
            PARTNER WITH KENZOIL
          </span>
        </motion.div>

        {/* Master Heading */}
        <motion.h2
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans font-black tracking-[-0.03em] uppercase leading-[0.96] text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-offwhite max-w-5xl select-none"
        >
          NEED THE RIGHT
          <br />
          LUBRICATION SOLUTION?
        </motion.h2>

        {/* Supporting Line */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-xl text-base sm:text-lg text-offwhite/75 font-normal leading-relaxed"
        >
          Tell us what you’re working with. We’ll help you find the right way forward.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-xs bg-oil-gold px-8 py-4 font-mono text-xs sm:text-sm uppercase tracking-wider font-bold text-[#0A0C0F] transition-all hover:bg-oil-gold-light hover:shadow-[0_0_24px_rgba(212,160,23,0.35)]"
          >
            <span>EXPLORE PRODUCTS</span>
            <span>→</span>
          </Link>

          <a
            href="#enquiry-desk"
            onClick={handleScrollToEnquiry}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-xs border border-white/20 bg-[#161B24]/60 px-8 py-4 font-mono text-xs sm:text-sm uppercase tracking-wider font-bold text-offwhite transition-all hover:border-oil-gold hover:text-oil-gold hover:bg-[#161B24]"
          >
            <span>REQUEST A QUOTE</span>
            <span>→</span>
          </a>
        </motion.div>

        {/* Footer Commercial Note */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 font-mono text-xs uppercase tracking-widest text-offwhite/40"
        >
          COMMERCIAL SUPPLY // TECHNICAL CONSULTATION // BULK BLENDING
        </motion.div>
      </Container>
    </section>
  );
}
