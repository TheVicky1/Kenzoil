"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/Container";
import { siteInfo } from "@/lib/site";

export default function ContactDirectChannels() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative py-20 sm:py-28 bg-[#07090D] text-offwhite border-b border-white/[0.08]">
      <Container>
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="h-1.5 w-6 bg-oil-gold" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-oil-gold font-semibold">
              INSTANT ACCESS
            </span>
          </div>
          <h2 className="font-sans font-bold text-offwhite tracking-[-0.03em] uppercase leading-[0.98] text-3xl sm:text-4xl lg:text-5xl">
            OR SPEAK TO US DIRECTLY.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-offwhite/75 font-normal">
            For product enquiries, quotations and general business enquiries.
          </p>
        </motion.div>

        {/* Two Large Communication Channels */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* PHONE CHANNEL */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative rounded-sm border border-white/[0.08] bg-[#0E1219]/80 p-8 sm:p-10 transition-all hover:border-oil-gold/40 hover:bg-[#121620]"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-oil-gold font-bold">
                DIRECT TELEPHONE // TECHNICAL &amp; COMMERCIAL
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" title="Direct Phone Line Active" />
            </div>

            <span className="block font-mono text-xs text-offwhite/50 uppercase tracking-wider mb-2">
              DISPATCH &amp; ORDERS DESK
            </span>

            <a
              href={`tel:${siteInfo.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-3 text-2xl sm:text-3xl lg:text-4xl font-black font-mono tracking-tight text-offwhite group-hover:text-oil-gold transition-colors"
              aria-label={`Call KenzOil directly at ${siteInfo.phone}`}
            >
              <span>{siteInfo.phone}</span>
              <svg
                className="w-6 h-6 text-oil-gold opacity-60 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <div className="mt-6 pt-5 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-offwhite/50">
              <span>SUPPORT HOURS: MON — SAT</span>
              <span className="text-offwhite/80">9:30 AM — 7:30 PM (IST)</span>
            </div>
          </motion.div>

          {/* EMAIL CHANNEL */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="group relative rounded-sm border border-white/[0.08] bg-[#0E1219]/80 p-8 sm:p-10 transition-all hover:border-oil-gold/40 hover:bg-[#121620]"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-oil-gold font-bold">
                COMMERCIAL &amp; BULK DESK
              </span>
              <span className="h-2 w-2 rounded-full bg-oil-gold animate-pulse" title="Commercial Email Active" />
            </div>

            <span className="block font-mono text-xs text-offwhite/50 uppercase tracking-wider mb-2">
              CENTRAL CORRESPONDENCE
            </span>

            <a
              href={`mailto:${siteInfo.email}`}
              className="inline-flex items-center gap-3 text-xl sm:text-2xl lg:text-3xl font-black font-mono tracking-tight text-offwhite group-hover:text-oil-gold transition-colors"
              aria-label={`Send Email to ${siteInfo.email}`}
            >
              <span className="break-all">{siteInfo.email}</span>
              <svg
                className="w-6 h-6 text-oil-gold opacity-60 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <div className="mt-6 pt-5 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-offwhite/50">
              <span>RESPONSE TIME</span>
              <span className="text-offwhite/80">Within 24 Business Hours</span>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
