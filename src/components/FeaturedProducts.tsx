"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

export type FeaturedItem = {
  id: string;
  index: string;
  name: string;
  categorySlug: string;
  categoryLabel: string;
  applicationTag: string;
  shortDescription: string;
  image: string;
};

export const featuredProducts: FeaturedItem[] = [
  {
    id: "diesel-engine-oils",
    index: "01",
    name: "Kenzoil Diesel Engine Oils",
    categorySlug: "automotive",
    categoryLabel: "Automotive Lubricants",
    applicationTag: "Heavy-Duty Diesel",
    shortDescription:
      "High-performance heavy-duty diesel lubrication engineered for commercial transport and severe operating loads.",
    image: "/images/featured/diesel-engine-oils.jpg",
  },
  {
    id: "hydraulic-oils",
    index: "02",
    name: "Kenzoil Hydraulic Oils",
    categorySlug: "industrial",
    categoryLabel: "Industrial Lubricants",
    applicationTag: "Anti-Wear Hydraulic",
    shortDescription:
      "Premium anti-wear hydraulic formulation delivering smooth power transmission and superior cavitation defense.",
    image: "/images/featured/hydraulic-oils.jpg",
  },
  {
    id: "super-multigrade-engine-oil",
    index: "03",
    name: "Kenzoil Super Multigrade Engine Oil",
    categorySlug: "automotive",
    categoryLabel: "Automotive Lubricants",
    applicationTag: "All-Season Multigrade",
    shortDescription:
      "All-season multi-grade formulation delivering rapid cold starts and resilient high-temperature engine protection.",
    image: "/images/featured/super-multigrade-oil.jpg",
  },
  {
    id: "industrial-gear-oils",
    index: "04",
    name: "Kenzoil Industrial Gear Oils",
    categorySlug: "industrial",
    categoryLabel: "Industrial Lubricants",
    applicationTag: "Extreme Pressure (EP)",
    shortDescription:
      "Extreme-pressure industrial gear lubricant providing heavy load-carrying capacity and tooth surface protection.",
    image: "/images/featured/industrial-gear-oils.jpg",
  },
];

export default function FeaturedProducts() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const current = featuredProducts[activeIndex];

  return (
    <section className="relative overflow-hidden bg-[#0A0C0F] border-t border-white/[0.06] py-8 sm:py-10 lg:py-12 text-offwhite">
      {/* Soft atmospheric ambient glow behind the spotlight area */}
      <div
        className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 h-[380px] w-[380px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(217,138,61,0.22) 0%, rgba(232,168,85,0.08) 45%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10 flex flex-col justify-center min-h-0">
        {/* 1. Bold Scroll-Triggered Section Heading */}
        <SectionHeading
          title="FEATURED PRODUCTS"
          action={
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-offwhite/75 transition-colors hover:text-oil-gold"
            >
              <span>View Full Catalogue</span>
              <span
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          }
        />

        {/* 2. Open Editorial Spotlight Composition */}
        <div className="mt-5 sm:mt-6 lg:mt-7 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDE: Product Typography & Direct Action */}
          <div className="order-2 relative flex flex-col justify-center lg:order-1 lg:col-span-5">
            {/* Subtle atmospheric ambient glow behind the title area */}
            <div
              className="pointer-events-none absolute -top-10 -left-6 -z-10 h-60 w-60 rounded-full opacity-15 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(217,138,61,0.25) 0%, rgba(232,168,85,0.1) 40%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col"
              >
                {/* Subtle Industrial Watermark Index in Background */}
                <span
                  className="pointer-events-none absolute -top-8 -left-3 -z-10 select-none font-mono text-7xl sm:text-8xl font-black text-white/[0.035] tracking-tighter leading-none"
                  aria-hidden="true"
                >
                  {current.index}
                </span>

                {/* Application Tag Pill */}
                <div className="flex items-center">
                  <span className="inline-flex items-center gap-1.5 rounded-xs border border-white/12 bg-[#161B24] px-3 py-0.5 font-mono text-[11px] font-medium text-oil-gold backdrop-blur-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-oil-gold animate-pulse" />
                    {current.applicationTag}
                  </span>
                </div>

                {/* Refined Editorial Product Title with Oil-Gold Left Anchor */}
                <div className="mt-3 border-l-2 border-oil-gold pl-4 sm:pl-5">
                  <h3 className="text-2xl font-normal tracking-tight text-offwhite sm:text-3xl lg:text-4xl font-editorial leading-[1.1]">
                    {current.name}
                  </h3>

                  {/* Concise Description */}
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-offwhite/75 max-w-md font-normal">
                    {current.shortDescription}
                  </p>
                </div>

                {/* Integrated Oil-Gold CTA Button */}
                <div className="mt-5 pl-4 sm:pl-5">
                  <Link
                    href={`/products#${current.categorySlug}`}
                    className="group inline-flex items-center gap-2.5 rounded-xs bg-oil-gold px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#060709] shadow-[0_10px_24px_-6px_rgba(217,138,61,0.4)] transition-all duration-300 hover:bg-oil-gold-light hover:shadow-[0_14px_30px_-4px_rgba(217,138,61,0.6)]"
                  >
                    <span>Explore in Catalogue</span>
                    <span
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT SIDE: Floating Cinematic Product Visual */}
          <div className="order-1 relative flex items-center justify-center lg:order-2 lg:col-span-7">
            {/* Ambient liquid glow behind the image */}
            <div
              className="pointer-events-none absolute h-[280px] w-[280px] sm:h-[360px] sm:w-[360px] rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(217,138,61,0.25) 0%, rgba(181,80,43,0.1) 45%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            {/* Continuous Gentle Floating Motion */}
            <motion.div
              animate={prefersReducedMotion ? {} : { y: [0, -6, 0] }}
              transition={{
                duration: 6.5,
                ease: "easeInOut",
                repeat: Infinity,
              }}
              className="relative w-full max-w-[460px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 1.02 }
                  }
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-xl sm:rounded-2xl bg-[#11141A] border border-white/[0.08] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.9),0_0_20px_rgba(217,138,61,0.12)]"
                >
                  <Image
                    src={current.image}
                    alt={`${current.name} - ${current.applicationTag}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 460px"
                    priority
                    className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                  />

                  {/* Soft dark-to-transparent gradient edge overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0C0F]/80 via-transparent to-black/20" />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* 3. Refined Horizontal Product Selector Rail */}
        <div className="mt-6 lg:mt-7 border-t border-white/[0.08] pt-4 sm:pt-5">
          <div
            role="tablist"
            aria-label="Featured products navigation"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {featuredProducts.map((product, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={product.id}
                  type="button"
                  role="tab"
                  id={`spotlight-tab-${product.id}`}
                  aria-selected={isActive}
                  aria-controls={`spotlight-panel-${product.id}`}
                  tabIndex={0}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(index);
                    }
                  }}
                  className={`group relative flex flex-col justify-center rounded-xs px-3.5 py-2.5 text-left transition-all duration-300 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-oil-gold cursor-pointer min-h-[68px] border ${
                    isActive
                      ? "bg-[#161B24] border-white/15 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.7)]"
                      : "bg-[#11141A]/60 border-white/[0.05] hover:bg-[#161B24]/70 hover:border-white/10"
                  }`}
                >
                  {/* Active top line */}
                  {isActive && (
                    <motion.div
                      layoutId="spotlight-active-indicator"
                      className="absolute top-0 left-3 right-3 h-0.5 bg-oil-gold"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}

                  <p
                    className={`text-xs sm:text-sm font-semibold tracking-tight transition-colors leading-snug ${
                      isActive
                        ? "text-offwhite"
                        : "text-offwhite/75 group-hover:text-offwhite"
                    }`}
                  >
                    {product.name}
                  </p>

                  <p
                    className={`mt-0.5 font-mono text-[11px] transition-colors ${
                      isActive
                        ? "text-oil-gold font-medium"
                        : "text-oil-gold/80 group-hover:text-oil-gold"
                    }`}
                  >
                    {product.applicationTag}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
