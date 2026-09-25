"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/Container";

export default function ContactLocations() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative py-24 sm:py-32 bg-[#0A0C0F] text-offwhite border-b border-white/[0.08]">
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
              PHYSICAL HUBS
            </span>
          </div>
          <h2 className="font-sans font-bold text-offwhite tracking-[-0.03em] uppercase leading-[0.98] text-4xl sm:text-5xl lg:text-6xl">
            OUR LOCATIONS
          </h2>
          <p className="mt-4 text-base sm:text-lg text-offwhite/75 font-normal">
            Manufacturing, laboratory testing, and commercial administration facilities in Gujarat, India.
          </p>
        </motion.div>

        {/* Locations Grid: 01 Office & 02 Factory */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* 01 OFFICE */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-sm border border-white/[0.08] bg-[#0E1219] p-8 sm:p-10 border-l-2 border-l-oil-gold flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-black text-oil-gold">
                    01
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-offwhite font-bold">
                    OFFICE // COMMERCIAL HEADQUARTERS
                  </span>
                </div>
                <span className="font-mono text-xs text-offwhite/50 uppercase tracking-widest">
                  ANKLESHWAR
                </span>
              </div>

              <h3 className="font-sans font-bold text-2xl text-offwhite tracking-tight">
                Ankleshwar Commercial HQ
              </h3>
              <p className="mt-2 font-mono text-xs text-offwhite/50 uppercase tracking-wider">
                Corporate Inquiries &bull; Commercial Dispatch &bull; Customer Accounts
              </p>

              <address className="mt-6 font-mono text-sm sm:text-base text-offwhite/85 not-italic leading-relaxed border-t border-white/[0.06] pt-6">
                8, J.M. Complex,
                <br />
                Nr. Lupin Limited,
                <br />
                G.I.D.C. Estate,
                <br />
                Ankleshwar - 393002,
                <br />
                Gujarat, India
              </address>
            </div>

            <div className="mt-8 pt-5 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-offwhite/50">
              <span>LOCATION TYPE</span>
              <span className="text-oil-gold font-semibold uppercase">Administrative &amp; Sales</span>
            </div>
          </motion.div>

          {/* 02 FACTORY */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-sm border border-white/[0.08] bg-[#0E1219] p-8 sm:p-10 border-l-2 border-l-oil-gold flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-black text-oil-gold">
                    02
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-offwhite font-bold">
                    FACTORY // BLENDING &amp; PRODUCTION
                  </span>
                </div>
                <span className="font-mono text-xs text-offwhite/50 uppercase tracking-widest">
                  PANOLI G.I.D.C.
                </span>
              </div>

              <h3 className="font-sans font-bold text-2xl text-offwhite tracking-tight">
                Panoli Blending &amp; Manufacturing Plant
              </h3>
              <p className="mt-2 font-mono text-xs text-offwhite/50 uppercase tracking-wider">
                Base-Stock Synthesis &bull; Grease Processing &bull; Bulk Filling
              </p>

              <address className="mt-6 font-mono text-sm sm:text-base text-offwhite/85 not-italic leading-relaxed border-t border-white/[0.06] pt-6">
                Plot No. 905/11/14,
                <br />
                G.I.D.C. Panoli - 394116,
                <br />
                Gujarat, India
              </address>
            </div>

            <div className="mt-8 pt-5 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-offwhite/50">
              <span>FACILITY TYPE</span>
              <span className="text-oil-gold font-semibold uppercase">Production &amp; QA Lab</span>
            </div>
          </motion.div>

        </div>

        {/* Operating Hours Block */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 rounded-sm border border-white/[0.08] bg-[#0E1219]/60 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-xs border border-oil-gold/30 bg-oil-gold/10 flex items-center justify-center text-oil-gold shrink-0">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-oil-gold font-bold block">
                OPERATING HOURS
              </span>
              <h4 className="text-lg font-bold text-offwhite">
                Official Commercial &amp; Plant Timings
              </h4>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 font-mono text-xs sm:text-sm">
            <div>
              <span className="text-offwhite/50 uppercase block mb-1">MON — SAT</span>
              <span className="text-offwhite font-bold text-base">9:30 AM — 7:30 PM (IST)</span>
            </div>
            <div className="h-8 w-px bg-white/10 hidden sm:block" />
            <div>
              <span className="text-offwhite/50 uppercase block mb-1">SUNDAY</span>
              <span className="text-rose-400 font-bold text-base uppercase">CLOSED</span>
            </div>
          </div>
        </motion.div>

      </Container>
    </section>
  );
}
