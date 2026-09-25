"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

/* ========================================================================== */
/* 4 CORE ENGINEERING PRINCIPLES (PRESERVED & REFINED EDITORIAL CONTENT)     */
/* ========================================================================== */
export interface EngineeringStage {
  id: string;
  index: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
  milestone: number; // 0.0 to 1.0 along scroll progress
}

export const ENGINEERING_STAGES: EngineeringStage[] = [
  {
    id: "consistent-performance",
    index: "01",
    tag: "CONSISTENT PERFORMANCE",
    title: "Laminar Flow & Steady Hydraulic Pressure",
    subtitle: "High-Velocity Circuit Stability",
    description:
      "Formulated with shear-stable polymers and rapid air-release additives to sustain uniform laminar flow. The fluid resists cavitation and pressure drops under continuous high-velocity circulation.",
    highlight: "Zero Cavitation",
    milestone: 0.16,
  },
  {
    id: "thermal-stability",
    index: "02",
    tag: "THERMAL STABILITY",
    title: "Molecular Resilience Under Extreme Heat",
    subtitle: "Thermal Shear & Oxidation Resistance",
    description:
      "High-viscosity-index synthetic base stocks resist molecular degradation in severe high-temperature environments, preventing oil thinning, thermal oxidation, and varnish formation.",
    highlight: "High-VI Retention",
    milestone: 0.40,
  },
  {
    id: "engineered-protection",
    index: "03",
    tag: "ENGINEERED PROTECTION",
    title: "Hydrodynamic Boundary Layer Defense",
    subtitle: "Continuous Metal-to-Metal Shielding",
    description:
      "Polar anti-wear compounds bond to metallic contact surfaces under extreme loads, creating an unyielding micro-film cushion that completely prevents metal-to-metal contact and micro-pitting.",
    highlight: "Surface Separation",
    milestone: 0.65,
  },
  {
    id: "quality-control",
    index: "04",
    tag: "QUALITY CONTROL",
    title: "Precision Formulation & Spectroscopic Audit",
    subtitle: "Multi-Point Purity Calibration",
    description:
      "Every batch undergoes automated kinematic calibration and spectroscopic fingerprinting to guarantee unvarying chemical purity and viscosity repeatability across every drum.",
    highlight: "100% Batch Audit",
    milestone: 0.89,
  },
];

/* ========================================================================== */
/* CINEMATIC 3D SERPENTINE GEOMETRY (VIEWBOX: 0 0 1200 2550)                  */
/* Substantial 48px outer pipe diameter, 26px volumetric oil lumen.           */
/* Broad 720px horizontal runs, 140px generous radius turns, 550px bays.      */
/* ========================================================================== */
const DESKTOP_SERPENTINE_PATH =
  "M 120 0 L 120 70 A 120 120 0 0 0 240 190 L 960 190 A 140 140 0 0 1 1100 330 L 1100 600 A 140 140 0 0 1 960 740 L 240 740 A 140 140 0 0 0 100 880 L 100 1150 A 140 140 0 0 0 240 1290 L 960 1290 A 140 140 0 0 1 1100 1430 L 1100 1700 A 140 140 0 0 1 960 1840 L 240 1840 A 140 140 0 0 0 100 1980 L 100 2250 A 140 140 0 0 0 240 2390 L 480 2390 A 120 120 0 0 1 600 2510 L 600 2550";

/* Parametric point calculation for 3D fluid meniscus along the 6907 unit path */
function getDesktopPoint(t: number): { x: number; y: number } {
  const clamped = Math.max(0, Math.min(1, t));
  const s = clamped * 6907;

  // 1: M 120 0 -> L 120 70 (len: 70, end: 70)
  if (s <= 70) return { x: 120, y: s };

  // 2: A 120 120 0 0 0 240 190 (len: 188.5, end: 258.5)
  if (s <= 258.5) {
    const f = (s - 70) / 188.5;
    const a = Math.PI - f * (Math.PI / 2);
    return { x: 240 + 120 * Math.cos(a), y: 70 + 120 * Math.sin(a) };
  }

  // 3: L 960 190 (len: 720, end: 978.5)
  if (s <= 978.5) {
    const f = (s - 258.5) / 720;
    return { x: 240 + f * 720, y: 190 };
  }

  // 4: A 140 140 0 0 1 1100 330 (len: 220, end: 1198.5)
  if (s <= 1198.5) {
    const f = (s - 978.5) / 220;
    const a = -Math.PI / 2 + f * (Math.PI / 2);
    return { x: 960 + 140 * Math.cos(a), y: 330 + 140 * Math.sin(a) };
  }

  // 5: L 1100 600 (len: 270, end: 1468.5)
  if (s <= 1468.5) {
    const f = (s - 1198.5) / 270;
    return { x: 1100, y: 330 + f * 270 };
  }

  // 6: A 140 140 0 0 1 960 740 (len: 220, end: 1688.5)
  if (s <= 1688.5) {
    const f = (s - 1468.5) / 220;
    const a = 0 + f * (Math.PI / 2);
    return { x: 960 + 140 * Math.cos(a), y: 600 + 140 * Math.sin(a) };
  }

  // 7: L 240 740 (len: 720, end: 2408.5)
  if (s <= 2408.5) {
    const f = (s - 1688.5) / 720;
    return { x: 960 - f * 720, y: 740 };
  }

  // 8: A 140 140 0 0 0 100 880 (len: 220, end: 2628.5)
  if (s <= 2628.5) {
    const f = (s - 2408.5) / 220;
    const a = -Math.PI / 2 - f * (Math.PI / 2);
    return { x: 240 + 140 * Math.cos(a), y: 880 + 140 * Math.sin(a) };
  }

  // 9: L 100 1150 (len: 270, end: 2898.5)
  if (s <= 2898.5) {
    const f = (s - 2628.5) / 270;
    return { x: 100, y: 880 + f * 270 };
  }

  // 10: A 140 140 0 0 0 240 1290 (len: 220, end: 3118.5)
  if (s <= 3118.5) {
    const f = (s - 2898.5) / 220;
    const a = Math.PI - f * (Math.PI / 2);
    return { x: 240 + 140 * Math.cos(a), y: 1150 + 140 * Math.sin(a) };
  }

  // 11: L 960 1290 (len: 720, end: 3838.5)
  if (s <= 3838.5) {
    const f = (s - 3118.5) / 720;
    return { x: 240 + f * 720, y: 1290 };
  }

  // 12: A 140 140 0 0 1 1100 1430 (len: 220, end: 4058.5)
  if (s <= 4058.5) {
    const f = (s - 3838.5) / 220;
    const a = -Math.PI / 2 + f * (Math.PI / 2);
    return { x: 960 + 140 * Math.cos(a), y: 1430 + 140 * Math.sin(a) };
  }

  // 13: L 1100 1700 (len: 270, end: 4328.5)
  if (s <= 4328.5) {
    const f = (s - 4058.5) / 270;
    return { x: 1100, y: 1430 + f * 270 };
  }

  // 14: A 140 140 0 0 1 960 1840 (len: 220, end: 4548.5)
  if (s <= 4548.5) {
    const f = (s - 4328.5) / 220;
    const a = 0 + f * (Math.PI / 2);
    return { x: 960 + 140 * Math.cos(a), y: 1700 + 140 * Math.sin(a) };
  }

  // 15: L 240 1840 (len: 720, end: 5268.5)
  if (s <= 5268.5) {
    const f = (s - 4548.5) / 720;
    return { x: 960 - f * 720, y: 1840 };
  }

  // 16: A 140 140 0 0 0 100 1980 (len: 220, end: 5488.5)
  if (s <= 5488.5) {
    const f = (s - 5268.5) / 220;
    const a = -Math.PI / 2 - f * (Math.PI / 2);
    return { x: 240 + 140 * Math.cos(a), y: 1980 + 140 * Math.sin(a) };
  }

  // 17: L 100 2250 (len: 270, end: 5758.5)
  if (s <= 5758.5) {
    const f = (s - 5488.5) / 270;
    return { x: 100, y: 1980 + f * 270 };
  }

  // 18: A 140 140 0 0 0 240 2390 (len: 220, end: 5978.5)
  if (s <= 5978.5) {
    const f = (s - 5758.5) / 220;
    const a = Math.PI - f * (Math.PI / 2);
    return { x: 240 + 140 * Math.cos(a), y: 2250 + 140 * Math.sin(a) };
  }

  // 19: L 480 2390 (len: 240, end: 6218.5)
  if (s <= 6218.5) {
    const f = (s - 5978.5) / 240;
    return { x: 240 + f * 240, y: 2390 };
  }

  // 20: A 120 120 0 0 1 600 2510 (len: 188.5, end: 6407)
  if (s <= 6407) {
    const f = (s - 6218.5) / 188.5;
    const a = -Math.PI / 2 + f * (Math.PI / 2);
    return { x: 480 + 120 * Math.cos(a), y: 2510 + 120 * Math.sin(a) };
  }

  // 21: L 600 2550 (len: 40, end: 6447)
  const f = Math.min(1, (s - 6407) / 40);
  return { x: 600, y: 2510 + f * 40 };
}

/* Restrained Machined Hardware Flange Collars at structural turn transitions */
const MACHINED_COUPLERS = [
  { x: 240, y: 190, vertical: false },
  { x: 960, y: 190, vertical: false },
  { x: 1100, y: 330, vertical: true },
  { x: 1100, y: 600, vertical: true },
  { x: 960, y: 740, vertical: false },
  { x: 240, y: 740, vertical: false },
  { x: 100, y: 880, vertical: true },
  { x: 100, y: 1150, vertical: true },
  { x: 240, y: 1290, vertical: false },
  { x: 960, y: 1290, vertical: false },
  { x: 1100, y: 1430, vertical: true },
  { x: 1100, y: 1700, vertical: true },
  { x: 960, y: 1840, vertical: false },
  { x: 240, y: 1840, vertical: false },
  { x: 100, y: 1980, vertical: true },
  { x: 100, y: 2250, vertical: true },
  { x: 240, y: 2390, vertical: false },
  { x: 480, y: 2390, vertical: false },
];

/* ========================================================================== */
/* MACHINED INDUSTRIAL HARDWARE COUPLER COMPONENT                             */
/* ========================================================================== */
function IndustrialCoupler({
  x,
  y,
  vertical = false,
}: {
  x: number;
  y: number;
  vertical?: boolean;
}) {
  const rotation = vertical ? 90 : 0;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation})`}>
      {/* Outer flange contact shadow */}
      <rect
        x="-7"
        y="-30"
        width="14"
        height="60"
        rx="3"
        fill="#040608"
        opacity="0.8"
      />
      {/* Heavy machined steel coupling collar */}
      <rect
        x="-5"
        y="-28"
        width="10"
        height="56"
        rx="2.5"
        fill="url(#machined-collar-grad)"
        stroke="#4a596e"
        strokeWidth="0.8"
      />
      {/* Recessed black rubber compression gasket */}
      <rect x="-1.5" y="-24" width="3" height="48" fill="#0c1015" />
      {/* Precision socket-head cap screws */}
      <circle cx="0" cy="-20" r="1.8" fill="#d2d8e0" stroke="#1b212b" strokeWidth="0.8" />
      <circle cx="0" cy="-10" r="1.5" fill="#8b98a8" stroke="#1b212b" strokeWidth="0.8" />
      <circle cx="0" cy="10" r="1.5" fill="#8b98a8" stroke="#1b212b" strokeWidth="0.8" />
      <circle cx="0" cy="20" r="1.8" fill="#d2d8e0" stroke="#1b212b" strokeWidth="0.8" />
    </g>
  );
}

/* ========================================================================== */
/* EDITORIAL ENGINEERING CARD COMPONENT                                       */
/* Clean, restrained, premium typography; zero arcade badges or LEDs.         */
/* ========================================================================== */
interface EditorialCardProps {
  stage: EngineeringStage;
  isRevealed: boolean;
}

function EditorialCard({ stage, isRevealed }: EditorialCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`group relative w-full transition-all duration-700 ease-out select-none ${isRevealed
          ? "opacity-100 translate-y-0"
          : prefersReducedMotion
            ? "opacity-40 translate-y-0"
            : "opacity-35 translate-y-3"
        }`}
    >
      <div
        className={`relative overflow-hidden rounded-xl border p-7 sm:p-8 transition-all duration-700 backdrop-blur-md ${isRevealed
            ? "border-white/20 bg-[#121620]/92 shadow-[0_24px_54px_-12px_rgba(0,0,0,0.9),0_0_32px_-4px_rgba(217,138,61,0.14)]"
            : "border-white/[0.06] bg-[#0d1015]/65 shadow-none"
          }`}
      >
        {/* Subtle Ambient Accent Glow in Card Corner */}
        <div
          className={`pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full blur-2xl transition-opacity duration-700 ${isRevealed ? "bg-oil-gold/12 opacity-100" : "opacity-0"
            }`}
          aria-hidden="true"
        />

        {/* Top Meta Strip: Stage Index & Category Tag */}
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <span
              className={`font-mono text-xs font-semibold tracking-wider transition-colors duration-500 ${isRevealed ? "text-oil-gold" : "text-white/40"
                }`}
            >
              {stage.index}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span
              className={`font-mono text-[11px] uppercase tracking-[0.22em] transition-colors duration-500 ${isRevealed ? "text-offwhite/80 font-medium" : "text-white/35"
                }`}
            >
              {stage.tag}
            </span>
          </div>

          <span
            className={`font-mono text-[10.5px] uppercase tracking-wider transition-colors duration-500 px-2.5 py-1 rounded-full border ${isRevealed
                ? "border-oil-gold/35 bg-oil-gold/10 text-oil-gold-light font-medium"
                : "border-white/[0.08] bg-white/[0.02] text-white/30"
              }`}
          >
            {stage.highlight}
          </span>
        </div>

        {/* Card Title & Subtitle */}
        <div className="mt-5">
          <h3
            className={`font-editorial text-2xl sm:text-[26px] font-normal tracking-tight leading-snug transition-colors duration-500 ${isRevealed ? "text-offwhite" : "text-offwhite/50"
              }`}
          >
            {stage.title}
          </h3>
          <p
            className={`mt-1.5 font-mono text-xs tracking-wide transition-colors duration-500 ${isRevealed ? "text-oil-gold/95 font-medium" : "text-white/35"
              }`}
          >
            {stage.subtitle}
          </p>
        </div>

        {/* Narrative Description */}
        <p
          className={`mt-4 text-[13.5px] sm:text-sm leading-relaxed transition-colors duration-500 ${isRevealed ? "text-offwhite/85" : "text-offwhite/35"
            }`}
        >
          {stage.description}
        </p>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* MAIN WHY KENZOIL COMPONENT                                                 */
/* ========================================================================== */
export default function WhyKenzoil() {
  const sectionRef = useRef<HTMLElement | null>(null);

  // Unpinned, natural scroll tracking across the full tall section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 75%"],
  });

  // Physically grounded spring for liquid flow progression
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 26,
    restDelta: 0.001,
  });

  // Current numeric progress state (0 to 1)
  const [currentProgress, setCurrentProgress] = useState(0);

  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (v) => {
      const clamped = Math.max(0, Math.min(1, v));
      setCurrentProgress(clamped);
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  const fluidHead = getDesktopPoint(currentProgress);

  return (
    <section
      id="why-kenzoil"
      ref={sectionRef}
      className="relative w-full bg-[#0A0C0F] text-offwhite border-t border-white/[0.06] overflow-hidden"
    >
      {/* Scoped CSS Keyframe Animations for Fluid Sheen & Streamlines */}
      <style jsx>{`
        @keyframes oilSheenDrift {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -120;
          }
        }
        @keyframes oilShearSlow {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -90;
          }
        }
        .oil-sheen-drift {
          animation: oilSheenDrift 4.5s linear infinite;
        }
        .oil-shear-slow {
          animation: oilShearSlow 7s linear infinite;
        }
      `}</style>

      {/* Subtle Atmospheric Background Gradients */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 15%, rgba(217,138,61,0.08) 0%, transparent 45%), radial-gradient(circle at 90% 45%, rgba(217,138,61,0.07) 0%, transparent 50%), radial-gradient(circle at 20% 75%, rgba(217,138,61,0.07) 0%, transparent 50%), radial-gradient(circle at 80% 95%, rgba(181,80,43,0.06) 0%, transparent 40%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle Precision Grid Texture */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
        aria-hidden="true"
      />

      {/* ==================================================================== */}
      {/* 1. SECTION INTRO HEADER                                              */}
      {/* ==================================================================== */}
      <Container className="relative z-20 pt-16 sm:pt-20 md:pt-24 pb-8 sm:pb-10">
        <SectionHeading title="WHY KENZOIL" />
      </Container>

      {/* ==================================================================== */}
      {/* 2. DESKTOP CINEMATIC 3D SERPENTINE SYSTEM (lg:block, >= 1024px)      */}
      {/* 48px outer gunmetal conduit, 26px volumetric viscous oil flow.       */}
      {/* ==================================================================== */}
      <div className="hidden lg:block relative w-full max-w-[1260px] mx-auto px-6">
        <div className="relative w-full aspect-[1200/2550]">
          {/* CONTINUOUS 3D INDUSTRIAL CONDUIT SVG */}
          <svg
            viewBox="0 0 1200 2550"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {/* Deep Ambient Occlusion Drop Shadow Filter */}
              <filter
                id="pipe-ao-shadow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feGaussianBlur in="SourceAlpha" stdDeviation="15" />
                <feOffset dx="0" dy="12" result="offsetblur" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.75" />
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* 3D Cylindrical Gunmetal Conduit Shader */}
              <linearGradient
                id="gunmetal-cylindrical-grad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1a202a" />
                <stop offset="25%" stopColor="#2c3645" />
                <stop offset="50%" stopColor="#1b222c" />
                <stop offset="75%" stopColor="#2e3a4a" />
                <stop offset="100%" stopColor="#141921" />
              </linearGradient>

              {/* Machined Coupling Collar Gradient */}
              <linearGradient
                id="machined-collar-grad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#252f3c" />
                <stop offset="35%" stopColor="#4a5b70" />
                <stop offset="50%" stopColor="#222b37" />
                <stop offset="75%" stopColor="#3d4c5e" />
                <stop offset="100%" stopColor="#1e2530" />
              </linearGradient>

              {/* Deep Volumetric Oil Base (Dense optical absorption) */}
              <linearGradient
                id="oil-deep-bed"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#542504" />
                <stop offset="30%" stopColor="#7a370a" />
                <stop offset="70%" stopColor="#8c3f0c" />
                <stop offset="100%" stopColor="#542504" />
              </linearGradient>

              {/* Viscous Amber Lubricant Liquid Core */}
              <linearGradient
                id="oil-honey-body"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#b3580e" />
                <stop offset="25%" stopColor="#d98421" />
                <stop offset="50%" stopColor="#f5af42" />
                <stop offset="75%" stopColor="#e69129" />
                <stop offset="100%" stopColor="#b3580e" />
              </linearGradient>

              {/* Convex Fluid Meniscus Lens Bead Gradient */}
              <radialGradient
                id="meniscus-lens-grad"
                cx="35%"
                cy="35%"
                r="65%"
              >
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="30%" stopColor="#f5b342" />
                <stop offset="70%" stopColor="#d97416" />
                <stop offset="100%" stopColor="#5e2805" />
              </radialGradient>

              {/* Restrained Amber Ambient Bloom */}
              <filter
                id="subtle-amber-bloom"
                x="-30%"
                y="-30%"
                width="160%"
                height="160%"
              >
                <feGaussianBlur stdDeviation="8" result="bloom" />
                <feComposite in="SourceGraphic" in2="bloom" operator="over" />
              </filter>
            </defs>

            {/* ============================================================ */}
            {/* LAYER 1: Deep Ground Contact Ambient Occlusion Shadow        */}
            {/* ============================================================ */}
            <path
              d={DESKTOP_SERPENTINE_PATH}
              fill="none"
              stroke="#000000"
              strokeWidth="62"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.8"
              filter="url(#pipe-ao-shadow)"
            />

            {/* ============================================================ */}
            {/* LAYER 2: Outer 3D Gunmetal Cylindrical Conduit Chassis      */}
            {/* ============================================================ */}
            {/* Dark outer bezel depth */}
            <path
              d={DESKTOP_SERPENTINE_PATH}
              fill="none"
              stroke="#10141b"
              strokeWidth="50"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Main cylindrical satin steel body */}
            <path
              d={DESKTOP_SERPENTINE_PATH}
              fill="none"
              stroke="url(#gunmetal-cylindrical-grad)"
              strokeWidth="46"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Upper specular reflection line (anisotropic metal sheen) */}
            <path
              d={DESKTOP_SERPENTINE_PATH}
              fill="none"
              stroke="#586b85"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.75"
            />

            {/* ============================================================ */}
            {/* LAYER 3: Recessed Conduit Sight Channel (Inner Cavity)      */}
            {/* ============================================================ */}
            {/* Inset chamfered channel wall */}
            <path
              d={DESKTOP_SERPENTINE_PATH}
              fill="none"
              stroke="#080a0e"
              strokeWidth="34"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Deep recessed channel trough */}
            <path
              d={DESKTOP_SERPENTINE_PATH}
              fill="none"
              stroke="#050608"
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* ============================================================ */}
            {/* LAYER 4: Volumetric Viscous Amber Lubricant Stream           */}
            {/* ============================================================ */}
            {/* 4a. Ambient Fluid Warmth Bleed */}
            <motion.path
              d={DESKTOP_SERPENTINE_PATH}
              fill="none"
              stroke="#d98421"
              strokeWidth="32"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.18"
              filter="url(#subtle-amber-bloom)"
              style={{ pathLength: smoothProgress }}
            />

            {/* 4b. Deep Amber Viscosity Bed (Dense Optical Mass) */}
            <motion.path
              d={DESKTOP_SERPENTINE_PATH}
              fill="none"
              stroke="url(#oil-deep-bed)"
              strokeWidth="26"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: smoothProgress }}
            />

            {/* 4c. Translucent Honey-Gold Fluid Core */}
            <motion.path
              d={DESKTOP_SERPENTINE_PATH}
              fill="none"
              stroke="url(#oil-honey-body)"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: smoothProgress }}
            />

            {/* 4d. Viscous Laminar Shear Streamline (Internal flow velocity) */}
            <motion.path
              d={DESKTOP_SERPENTINE_PATH}
              fill="none"
              stroke="#ffd885"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="45 85"
              opacity="0.55"
              className="oil-shear-slow"
              style={{ pathLength: smoothProgress }}
            />

            {/* 4e. Cylindrical Gloss Specular Highlight (Liquid surface curvature) */}
            <motion.path
              d={DESKTOP_SERPENTINE_PATH}
              fill="none"
              stroke="#fff6e0"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
              style={{ pathLength: smoothProgress }}
            />

            {/* 4f. Moving Surface Sheen Waves (Dynamic liquid gloss life) */}
            <motion.path
              d={DESKTOP_SERPENTINE_PATH}
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="20 110"
              opacity="0.5"
              className="oil-sheen-drift"
              style={{ pathLength: smoothProgress }}
            />

            {/* ============================================================ */}
            {/* LAYER 5: Machined Precision Coupling Collars at Transitions */}
            {/* ============================================================ */}
            {MACHINED_COUPLERS.map((coupler, idx) => (
              <IndustrialCoupler
                key={`coupler-${idx}`}
                x={coupler.x}
                y={coupler.y}
                vertical={coupler.vertical}
              />
            ))}

            {/* ============================================================ */}
            {/* LAYER 6: Official Kenzoil Emblem Logo (At Leading Edge)      */}
            {/* ============================================================ */}
            {currentProgress > 0.008 && currentProgress < 0.992 && (
              <g>
                {/* Soft ambient liquid glow halo */}
                <circle
                  cx={fluidHead.x}
                  cy={fluidHead.y}
                  r="22"
                  fill="#d98421"
                  opacity="0.32"
                  filter="url(#subtle-amber-bloom)"
                />
                {/* Outer subtle protective ring */}
                <circle
                  cx={fluidHead.x}
                  cy={fluidHead.y}
                  r="15"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.35)"
                  strokeWidth="1.2"
                />
                {/* Exact Official SVG Emblem Logo Asset */}
                <image
                  href="/images/brand/kenzoil-emblem.svg"
                  x={fluidHead.x - 14}
                  y={fluidHead.y - 14}
                  width="28"
                  height="28"
                />
              </g>
            )}
          </svg>

          {/* ================================================================ */}
          {/* SPATIAL CARDS POSITIONED INSIDE EXPANSIVE FRAMED BAYS            */}
          {/* Guaranteed >= 115px clearance from outer edge of 48px conduit    */}
          {/* ================================================================ */}
          <div className="absolute inset-0 pointer-events-auto">
            {/* STAGE 01 CARD: Tier 1 Left Bay */}
            <div
              className="absolute"
              style={{
                top: "13.2%",
                left: "14%",
                width: "44%",
                maxWidth: "520px",
              }}
            >
              <EditorialCard
                stage={ENGINEERING_STAGES[0]}
                isRevealed={currentProgress >= ENGINEERING_STAGES[0].milestone}
              />
            </div>

            {/* STAGE 02 CARD: Tier 2 Right Bay */}
            <div
              className="absolute"
              style={{
                top: "35.2%",
                right: "14%",
                width: "44%",
                maxWidth: "520px",
              }}
            >
              <EditorialCard
                stage={ENGINEERING_STAGES[1]}
                isRevealed={currentProgress >= ENGINEERING_STAGES[1].milestone}
              />
            </div>

            {/* STAGE 03 CARD: Tier 3 Left Bay */}
            <div
              className="absolute"
              style={{
                top: "57.2%",
                left: "14%",
                width: "44%",
                maxWidth: "520px",
              }}
            >
              <EditorialCard
                stage={ENGINEERING_STAGES[2]}
                isRevealed={currentProgress >= ENGINEERING_STAGES[2].milestone}
              />
            </div>

            {/* STAGE 04 CARD: Tier 4 Right Bay */}
            <div
              className="absolute"
              style={{
                top: "79.2%",
                right: "14%",
                width: "44%",
                maxWidth: "520px",
              }}
            >
              <EditorialCard
                stage={ENGINEERING_STAGES[3]}
                isRevealed={currentProgress >= ENGINEERING_STAGES[3].milestone}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 3. SECTION OUTRO STATEMENT                                           */}
      {/* Clean, spacious transition block; guaranteed zero collision with pipe */}
      {/* ==================================================================== */}
      <div className="relative z-20 text-center py-16 sm:py-24 border-t border-white/[0.06] mt-4">
        <Container>
          <p className="font-editorial text-2xl sm:text-3xl md:text-4xl text-offwhite/90 tracking-tight">
            Protection that keeps motion moving.
          </p>
          <p className="mt-2 font-mono text-xs sm:text-[13px] uppercase tracking-[0.25em] text-oil-gold/80">
            Continuous Lubrication Integrity Across Every Cycle
          </p>
        </Container>
      </div>

      {/* ==================================================================== */}
      {/* 4. MOBILE & TABLET RESPONSIVE FLOW (< 1024px)                        */}
      {/* Substantial industrial sight conduit on left with volumetric fill   */}
      {/* ==================================================================== */}
      <div className="lg:hidden relative w-full px-4 sm:px-6 pb-12">
        <div className="relative max-w-xl mx-auto flex flex-col gap-12">
          {/* Substantial Left-Side Industrial Sight Conduit Track */}
          <div className="absolute top-4 bottom-8 left-3 sm:left-4 w-5 pointer-events-none -z-0">
            {/* Cylindrical Gunmetal Pipe Shell */}
            <div className="h-full w-4 bg-gradient-to-r from-[#12161d] via-[#2d3848] to-[#12161d] rounded-full mx-auto border border-white/15 relative overflow-hidden shadow-[inset_0_2px_6px_rgba(0,0,0,0.9),0_4px_12px_rgba(0,0,0,0.6)]">
              {/* Inner dark fluid channel */}
              <div className="absolute inset-x-0.5 inset-y-0 bg-[#07090c] rounded-full overflow-hidden">
                {/* Volumetric Rich Amber Liquid Fill */}
                <motion.div
                  className="w-full bg-gradient-to-b from-[#6b2f06] via-[#d98421] to-[#f5af42] rounded-full relative transition-all duration-300"
                  style={{
                    height: `${Math.min(100, Math.round(currentProgress * 105))}%`,
                  }}
                >
                  {/* Glossy liquid surface reflection */}
                  <div className="absolute left-0.5 top-0 bottom-0 w-0.5 bg-white/60 rounded-full" />
                  {/* Advancing official Kenzoil Emblem Logo on mobile pipe */}
                  <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 h-5 w-5 rounded-full overflow-hidden shadow-[0_0_10px_rgba(217,138,61,0.9)] flex items-center justify-center">
                    <img
                      src="/images/brand/kenzoil-emblem.svg"
                      alt="Kenzoil Official Emblem"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Stacked Editorial Cards Offset Safely from the Left Spine */}
          {ENGINEERING_STAGES.map((stage) => {
            const isRevealed = currentProgress >= stage.milestone;
            return (
              <div
                key={`mobile-stage-${stage.id}`}
                className="pl-9 sm:pl-11 relative z-10"
              >
                <EditorialCard stage={stage} isRevealed={isRevealed} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
