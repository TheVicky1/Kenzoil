"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useReducedMotion,
  animate,
  type MotionValue,
} from "framer-motion";

export type CarouselItem = {
  slug: string;
  name: string;
  index: number;
};

type CategoryMeta = {
  badge: string;
  code: string;
  valueProp: string;
  image: string;
};

const CATEGORY_META: Record<string, CategoryMeta> = {
  automotive: {
    badge: "Mobility & Fleet",
    code: "01 // AUTOMOTIVE",
    valueProp: "Severe-duty engine protection for commercial fleets and high-torque drivetrains.",
    image: "/images/categories/category-automotive.jpg",
  },
  industrial: {
    badge: "Plant Machinery",
    code: "02 // INDUSTRIAL",
    valueProp: "Anti-wear hydraulic and heavy gear oils engineered for continuous plant uptime.",
    image: "/images/categories/category-industrial.jpg",
  },
  textile: {
    badge: "High-Speed Looms",
    code: "03 // TEXTILE",
    valueProp: "High-speed scourable lubrication for automated weaving and spindle mechanisms.",
    image: "/images/categories/category-textile.jpg",
  },
  "metal-working": {
    badge: "Machining & Tooling",
    code: "04 // METAL WORKING",
    valueProp: "Formulated neat and soluble cutting fluids for precision CNC tooling operations.",
    image: "/images/categories/category-metal-working.jpg",
  },
  "rubber-process": {
    badge: "Polymer Compounding",
    code: "05 // RUBBER PROCESS",
    valueProp: "High-purity processing aids and secondary plasticizers for elastomer compounding.",
    image: "/images/categories/category-rubber-process.jpg",
  },
  transformer: {
    badge: "Dielectric Insulation",
    code: "06 // TRANSFORMER",
    valueProp: "High-dielectric insulating fluids for electrical arc suppression and cooling.",
    image: "/images/categories/category-transformer.jpg",
  },
  "white-oil": {
    badge: "High-Purity Mineral",
    code: "07 // WHITE OIL",
    valueProp: "Ultra-pure, chemically inert mineral oils meeting rigorous pharmacopoeia standards.",
    image: "/images/categories/category-white-oil.jpg",
  },
  grease: {
    badge: "Extreme-Load Bearings",
    code: "08 // GREASE",
    valueProp: "Extreme-pressure roller bearing greases formulated for severe shock loads and heat.",
    image: "/images/categories/category-grease.jpg",
  },
};

/* ========================================================================== */
/* CARD COMPONENT: REFINED INDUSTRIAL MATERIAL PANEL                          */
/* ========================================================================== */
function OrbitalCardFace({
  item,
  isCenter,
}: {
  item: CarouselItem;
  isCenter: boolean;
}) {
  const meta = CATEGORY_META[item.slug] || {
    badge: "Specialty Lubricants",
    code: `${String(item.index + 1).padStart(2, "0")} // LUBRICANTS`,
    valueProp: "Specialized high-performance lubricant formulations.",
    image: "/images/categories/category-automotive.jpg",
  };

  return (
    <Link
      href={`/products#${item.slug}`}
      className={`group flex h-[440px] w-[280px] sm:w-[295px] flex-col justify-between overflow-hidden rounded-xs border transition-all duration-300 ease-out select-none bg-gradient-to-b from-[#141820] via-[#101319] to-[#0A0C0F] ${
        isCenter
          ? "border-amber-500/60 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.95),0_0_28px_-4px_rgba(217,138,61,0.25)]"
          : "border-white/[0.08] shadow-[0_16px_36px_-16px_rgba(0,0,0,0.85)] hover:border-white/20"
      }`}
    >
      {/* 1. Cinematic Photographic Panel */}
      <div className="relative h-[200px] w-full overflow-hidden bg-[#0A0C0F] border-b border-white/[0.08]">
        <Image
          src={meta.image}
          alt={`${item.name} industrial lubrication application`}
          fill
          sizes="(max-width: 640px) 280px, 300px"
          priority={isCenter}
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Ambient Dark-to-Transparent Gradient Wash for text contrast and depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101319] via-transparent to-black/35 pointer-events-none" />

        {/* Category Application Badge in Top Right */}
        <div className="absolute top-3 right-3 z-10">
          <span className="inline-flex items-center rounded-xs border border-white/15 bg-[#060709]/85 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-oil-gold backdrop-blur-md">
            {meta.badge}
          </span>
        </div>
      </div>

      {/* 2. Middle Content Section (Streamlined Scannability) */}
      <div className="flex flex-1 flex-col justify-start p-5">
        <span className="font-mono text-[11px] font-semibold tracking-wider text-oil-gold uppercase">
          {meta.code}
        </span>

        <h3 className="mt-1.5 text-lg sm:text-xl font-bold tracking-tight text-offwhite transition-colors group-hover:text-oil-gold-light leading-snug">
          {item.name}
        </h3>

        {/* Exactly ONE Short Value Proposition (concise, high readability) */}
        <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-offwhite/75 font-normal line-clamp-2">
          {meta.valueProp}
        </p>
      </div>

      {/* 3. Bottom CTA Section with refined micro-hover */}
      <div className="mt-auto border-t border-white/[0.08] bg-[#0A0C0F]/70 px-5 py-3.5 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-oil-gold transition-colors group-hover:text-amber-300">
          <span>Explore Category</span>
          <span
            className="transition-transform duration-200 group-hover:translate-x-1.5"
            aria-hidden="true"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

/* ========================================================================== */
/* 3D ORBITAL CARD TRANSFORM COMPONENT                                        */
/* ========================================================================== */
function OrbitalCard({
  item,
  index,
  total,
  angle,
  radiusX,
  radiusY,
  onCardClick,
  onPointerEnter,
  onPointerLeave,
}: {
  item: CarouselItem;
  index: number;
  total: number;
  angle: MotionValue<number>;
  radiusX: number;
  radiusY: number;
  onCardClick: (index: number) => void;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
}) {
  const stepDegrees = 360 / total;
  const initialOffset = index * stepDegrees;

  // Derive 3D orbital trajectory from the continuous master angle
  const x = useTransform(angle, (a) => {
    const current = ((a + initialOffset) % 360 + 360) % 360;
    let diff = current;
    if (diff > 180) diff -= 360;
    const rad = (diff * Math.PI) / 180;
    return radiusX * Math.sin(rad);
  });

  const y = useTransform(angle, (a) => {
    const current = ((a + initialOffset) % 360 + 360) % 360;
    let diff = current;
    if (diff > 180) diff -= 360;
    const rad = (diff * Math.PI) / 180;
    // Inward curved dip: front cards sit slightly lower/forward
    return radiusY * (1 - Math.cos(rad));
  });

  const scale = useTransform(angle, (a) => {
    const current = ((a + initialOffset) % 360 + 360) % 360;
    let diff = current;
    if (diff > 180) diff -= 360;
    const rad = (diff * Math.PI) / 180;
    const depth = (Math.cos(rad) + 1) / 2; // 1 at front center, 0 at back
    return 0.80 + 0.28 * depth; // Front card reaches 1.08 scale
  });

  const rotateY = useTransform(angle, (a) => {
    const current = ((a + initialOffset) % 360 + 360) % 360;
    let diff = current;
    if (diff > 180) diff -= 360;
    const rad = (diff * Math.PI) / 180;
    // Controlled inward-facing perspective rotation
    return -Math.sin(rad) * 26;
  });

  const opacity = useTransform(angle, (a) => {
    const current = ((a + initialOffset) % 360 + 360) % 360;
    let diff = current;
    if (diff > 180) diff -= 360;
    const rad = (diff * Math.PI) / 180;
    const depth = (Math.cos(rad) + 1) / 2;
    return 0.58 + 0.42 * depth; // Front is 1.0, side cards remain visible and legible at 0.60+
  });

  const zIndex = useTransform(angle, (a) => {
    const current = ((a + initialOffset) % 360 + 360) % 360;
    let diff = current;
    if (diff > 180) diff -= 360;
    const rad = (diff * Math.PI) / 180;
    const depth = (Math.cos(rad) + 1) / 2;
    return Math.round(depth * 40) + 1; // Front cards naturally layer on top
  });

  const [isCenter, setIsCenter] = useState(false);

  useEffect(() => {
    const unsubscribe = angle.on("change", (a) => {
      const current = ((a + initialOffset) % 360 + 360) % 360;
      let diff = current;
      if (diff > 180) diff -= 360;
      setIsCenter(Math.abs(diff) < 22);
    });
    return () => unsubscribe();
  }, [angle, initialOffset]);

  return (
    <motion.div
      style={{
        x,
        y,
        scale,
        rotateY,
        opacity,
        zIndex,
        position: "absolute",
        transformStyle: "preserve-3d",
      }}
      className="cursor-pointer"
      onClick={() => onCardClick(index)}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <OrbitalCardFace item={item} isCenter={isCenter} />
    </motion.div>
  );
}

/* ========================================================================== */
/* MAIN CIRCULAR INWARD-SPINNING CAROUSEL                                     */
/* ========================================================================== */
export default function GlowCarousel({ items }: { items: CarouselItem[] }) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const angle = useMotionValue(0);
  const [radiusX, setRadiusX] = useState(380);
  const [radiusY, setRadiusY] = useState(24);
  const playbackRef = useRef<ReturnType<typeof animate> | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Calibrate orbital radius based on container width so cards never overflow
  const updateDimensions = useCallback(() => {
    if (!containerRef.current) return;
    const w = containerRef.current.offsetWidth;
    if (w < 640) {
      // Mobile: compact orbital radius contained inside screen
      setRadiusX(Math.min(w * 0.32, 130));
      setRadiusY(12);
    } else if (w < 1024) {
      // Tablet
      setRadiusX(Math.min(w * 0.36, 260));
      setRadiusY(18);
    } else {
      // Desktop
      setRadiusX(380);
      setRadiusY(24);
    }
  }, []);

  useEffect(() => {
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, [updateDimensions]);

  // Continuous smooth orbital rotation loop
  const startAutoplay = useCallback(() => {
    if (prefersReducedMotion) return;
    playbackRef.current?.stop();
    const current = angle.get();
    playbackRef.current = animate(angle, current - 360, {
      duration: 38, // 38 seconds per full orbit — smooth, continuous, cinematic
      ease: "linear",
      repeat: Infinity,
      repeatType: "loop",
    });
  }, [angle, prefersReducedMotion]);

  useEffect(() => {
    startAutoplay();
    return () => playbackRef.current?.stop();
  }, [startAutoplay]);

  // Click on any card to rotate and bring it front and center smoothly
  const handleCardClick = (index: number) => {
    const stepDegrees = 360 / items.length;
    const targetAngle = -index * stepDegrees;
    const current = angle.get();
    let delta = (targetAngle - current) % 360;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    playbackRef.current?.stop();
    animate(angle, current + delta, {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      onComplete: () => {
        if (!isPaused) startAutoplay();
      },
    });
  };

  // Manual Previous / Next controls
  const handleStep = (direction: "prev" | "next") => {
    const stepDegrees = 360 / items.length;
    const current = angle.get();
    const delta = direction === "next" ? -stepDegrees : stepDegrees;

    playbackRef.current?.stop();
    animate(angle, current + delta, {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
      onComplete: () => {
        if (!isPaused) startAutoplay();
      },
    });
  };

  // Pause when mouse hovers strictly over a card, resume when leaving card
  const handleCardPointerEnter = () => {
    setIsPaused(true);
    playbackRef.current?.pause();
  };

  const handleCardPointerLeave = () => {
    setIsPaused(false);
    playbackRef.current?.play();
  };

  return (
    <div className="relative w-full select-none">
      {/* Viewport container with perspective & strict overflow containment */}
      <div
        ref={containerRef}
        className="relative mx-auto flex h-[500px] w-full max-w-7xl items-center justify-center overflow-hidden py-4 sm:h-[530px]"
        style={{
          perspective: 1200,
        }}
      >
        {items.map((item, i) => (
          <OrbitalCard
            key={item.slug}
            item={item}
            index={i}
            total={items.length}
            angle={angle}
            radiusX={radiusX}
            radiusY={radiusY}
            onCardClick={handleCardClick}
            onPointerEnter={handleCardPointerEnter}
            onPointerLeave={handleCardPointerLeave}
          />
        ))}
      </div>

      {/* Orbit Navigation Controls & Guidance */}
      <div className="mt-4 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => handleStep("prev")}
          aria-label="Previous category"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-offwhite/20 bg-[#11141A] text-offwhite/80 transition-colors hover:border-oil-gold hover:text-oil-gold active:scale-95 cursor-pointer"
        >
          ←
        </button>

        <span className="font-mono text-[11px] uppercase tracking-wider text-offwhite/50">
          Click any card to inspect // Auto-orbiting
        </span>

        <button
          type="button"
          onClick={() => handleStep("next")}
          aria-label="Next category"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-offwhite/20 bg-[#11141A] text-offwhite/80 transition-colors hover:border-oil-gold hover:text-oil-gold active:scale-95 cursor-pointer"
        >
          →
        </button>
      </div>
    </div>
  );
}
