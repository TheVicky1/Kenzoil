"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/Container";

const officeAddress =
  "8, J.M. Complex, Nr. Lupin Limited, G.I.D.C. Estate, Ankleshwar - 393002, Gujarat, India";

export default function ContactMapBlock() {
  const prefersReducedMotion = useReducedMotion();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    officeAddress
  )}`;
  const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    officeAddress
  )}&output=embed`;

  return (
    <section className="relative py-20 sm:py-28 bg-[#07090D] text-offwhite border-b border-white/[0.08]">
      <Container>
        {/* Section Telemetry Bar */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-oil-gold animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-oil-gold font-bold">
              GEOSPATIAL REFERENCE // ANKLESHWAR HQ
            </span>
          </div>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-offwhite/70 hover:text-oil-gold transition-colors"
          >
            <span>OPEN IN GOOGLE MAPS</span>
            <svg
              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5 text-oil-gold"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </motion.div>

        {/* Industrial Framed Map Container */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-sm border border-white/[0.12] bg-[#0E1219] overflow-hidden shadow-2xl"
        >
          {/* Top Bar of the Console Frame */}
          <div className="flex items-center justify-between bg-[#121620] px-4 py-2.5 border-b border-white/[0.08] font-mono text-[11px] text-offwhite/60">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-oil-gold" />
              <span>G.I.D.C. ESTATE &bull; ANKLESHWAR 393002</span>
            </div>
            <span className="hidden md:inline text-offwhite/40">
              GUJARAT INDUSTRIAL CORRIDOR
            </span>
          </div>

          {/* Map Iframe */}
          <div className="relative w-full h-[380px] sm:h-[460px] bg-[#0A0C0F]">
            <iframe
              title="KenzOil Ankleshwar Commercial Headquarters Map"
              src={embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "contrast(1.05) brightness(0.92)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full h-full"
            />

            {/* Address Overlay Badge */}
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md rounded-xs border border-white/12 bg-[#0A0C0F]/90 p-4 backdrop-blur-md shadow-xl">
              <span className="font-mono text-[10px] uppercase tracking-widest text-oil-gold font-bold block mb-1">
                KENZOIL HEADQUARTERS
              </span>
              <p className="font-mono text-xs text-offwhite/90 leading-relaxed">
                8, J.M. Complex, Nr. Lupin Limited, G.I.D.C. Estate, Ankleshwar - 393002, Gujarat, India
              </p>
              <div className="pointer-events-auto mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between">
                <span className="font-mono text-[10px] text-offwhite/50">
                  VISITOR PARKING &amp; COMMERCIAL RECEPTION
                </span>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] text-oil-gold hover:underline font-semibold"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
