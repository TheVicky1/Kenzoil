"use client";

import React, { useState, useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/Container";
import KenzoilLogo from "@/components/KenzoilLogo";


/* ========================================================================== */
/* REAL-WORLD APPLICATION SECTORS (ALL GROUNDED IN ACTUAL PRODUCTS)           */
/* ========================================================================== */
interface ProtectedEnvironment {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  operatingEnvironment: string;
  formulations: string[];
  ambientColor: string;
  badge: string;
}

const PROTECTED_ENVIRONMENTS: ProtectedEnvironment[] = [
  {
    id: "heavy-transport",
    title: "Heavy Transport & Fleets",
    category: "Commercial Road & Heavy Haulage",
    subtitle: "High-output turbo diesel powertrains, multi-axle drivelines & heavy transport.",
    description:
      "Engineered for high-torque turbo diesel engines, multi-axle haulers, and severe continuous transport operating across high ambient dust and temperature gradients.",
    operatingEnvironment: "Severe thermal oxidation, high soot loading & 100,000+ km drain intervals",
    formulations: ["CF-4 15W-40 Super Fleet", "Super MG 20W-50", "Transfluid A Driveline", "Heavy Duty Coolant"],
    ambientColor: "#F59E0B",
    badge: "HEAVY TRANSPORT",
  },
  {
    id: "industrial-hydraulics",
    title: "Industrial Hydraulics & Plant Machinery",
    category: "Severe-Duty Hydraulic & Gear Systems",
    subtitle: "Severe-duty pumps, proportional valves & high-tonnage stamping presses.",
    description:
      "Formulated with balanced anti-wear zinc chemistry and shear-stable polymers to eliminate cavitation, resist continuous 350+ bar shock loads, and protect critical proportional valves.",
    operatingEnvironment: "350+ bar operating pressure, continuous shear & rapid thermal shock",
    formulations: ["Hydraulic AW 32 / 46 / 68", "EP Industrial Gear Oils", "Circulating Oils", "Vacuum Compressor Oils"],
    ambientColor: "#0284C7",
    badge: "INDUSTRIAL HYDRAULICS",
  },
  {
    id: "textile-machinery",
    title: "High-Speed Textile Machinery",
    category: "Precision High-RPM Spindles & Looms",
    subtitle: "High-RPM ring spinning frames, modern looms & knitting assemblies.",
    description:
      "Ultra-pure, transparent lubricant matrices engineered for high-RPM ring spinning spindles and precision looms. Delivers near-zero drag, instant heat dissipation, and zero staining on processed fabric.",
    operatingEnvironment: "15,000–25,000 RPM continuous velocity & zero-stain fabric tolerance",
    formulations: ["Kenzoil Spin Oil 12 / 22", "Anti-Wear Looms Oils", "High-Speed Knitting Fluids"],
    ambientColor: "#94A3B8",
    badge: "TEXTILE MACHINERY",
  },
  {
    id: "metal-machining",
    title: "Metalworking & Machining",
    category: "CNC Milling, Broaching & Extreme Forming",
    subtitle: "CNC milling, broaching, tapping, turning & heavy metal forming operations.",
    description:
      "Extreme-pressure micro-emulsions and neat cutting oils designed to flood the tool-workpiece interface, eliminate tool welding under high feed rates, and deliver fine surface finishes.",
    operatingEnvironment: "Flash shear contact temperatures (~800°C) & high-velocity chip removal",
    formulations: ["Soluble Cutting Fluids", "Neat Cutting Oils", "Industrial Rust Preventatives"],
    ambientColor: "#D97706",
    badge: "METALWORKING",
  },
  {
    id: "thermal-electrical",
    title: "Thermal & Electrical Systems",
    category: "Dielectric Insulation & Heat Transfer Boilers",
    subtitle: "Heat transfer thermic boilers, high-voltage transformers & switchgear.",
    description:
      "High thermal stability thermic heat transfer fluids with low vapor pressure, paired with high-dielectric-strength transformer insulating fluids engineered for power distribution systems.",
    operatingEnvironment: "Bulk fluid temperatures up to 320°C & 50+ kV/cm dielectric breakdown barrier",
    formulations: ["Thermic Fluid 32", "Transformer Insulating Oil", "Rubber Process Oils"],
    ambientColor: "#EA580C",
    badge: "THERMAL & ELECTRICAL",
  },
];

/* ========================================================================== */
/* HERO INDUSTRIAL ENVIRONMENT VISUAL COMPONENT                               */
/* ========================================================================== */
function HeroEnvironmentVisual({
  environment,
}: {
  environment: ProtectedEnvironment;
}) {
  const prefersReducedMotion = useReducedMotion();
  const id = useId().replace(/:/g, "_");

  return (
    <div className="relative w-full h-full rounded-sm border border-white/[0.08] bg-[#11141A]/90 p-4 sm:p-5 md:p-6 backdrop-blur-md overflow-hidden shadow-2xl flex flex-col justify-between">
      {/* Dynamic ambient atmospheric lighting reacting to active environment */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl pointer-events-none transition-all duration-700 opacity-25"
        style={{
          background: `radial-gradient(circle, ${environment.ambientColor} 0%, transparent 70%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full blur-3xl pointer-events-none transition-all duration-700 opacity-15"
        style={{
          background: `radial-gradient(circle, ${environment.ambientColor} 0%, transparent 70%)`,
        }}
      />

      {/* Grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Canvas Top Bar: Active Environment indicator & title */}
      <div className="relative z-10 flex items-center justify-between border-b border-offwhite/10 pb-2 sm:pb-3">
        <div className="flex items-center gap-2.5">
          <span
            className="h-2 w-2 rounded-full animate-pulse"
            style={{ backgroundColor: environment.ambientColor }}
          />
          <span className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-offwhite">
            {environment.title}
          </span>
        </div>
      </div>

      {/* Canvas Center: Authentic Industrial Machinery Schematic SVG */}
      <div className="relative z-10 mt-3 sm:mt-4 flex-1 min-h-[200px] sm:min-h-[230px] w-full flex items-center justify-center rounded-sm border border-offwhite/10 bg-[#07080B]/90 overflow-hidden">
        {environment.id === "heavy-transport" && (
          /* Heavy Transport: Piston-Cylinder Combustion & Hydrodynamic Skirt Film */
          <svg
            viewBox="0 0 500 240"
            className="w-full h-full p-4"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id={`${id}-combustion`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#EA580C" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`${id}-oilfilm`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#D97706" stopOpacity="0.4" />
              </linearGradient>
            </defs>

            {/* Cylinder Wall Bore (Left & Right) */}
            <rect x="70" y="20" width="30" height="200" fill="#181B22" stroke="#333A48" strokeWidth="2" />
            <rect x="400" y="20" width="30" height="200" fill="#181B22" stroke="#333A48" strokeWidth="2" />

            {/* Cylinder Wall Honing Hatch Lines */}
            <path d="M 70 40 L 100 70 M 70 80 L 100 110 M 70 120 L 100 150 M 70 160 L 100 190" stroke="#444C5E" strokeWidth="1" />
            <path d="M 400 40 L 430 70 M 400 80 L 430 110 M 400 120 L 430 150 M 400 160 L 430 190" stroke="#444C5E" strokeWidth="1" />

            {/* Hydrodynamic Oil Film along Cylinder Walls */}
            <rect x="100" y="20" width="6" height="200" fill={`url(#${id}-oilfilm)`} />
            <rect x="394" y="20" width="6" height="200" fill={`url(#${id}-oilfilm)`} />

            {/* Combustion Glow Top Chamber */}
            <rect x="106" y="20" width="288" height="40" fill={`url(#${id}-combustion)`} />

            {/* Piston Body (Reciprocating Stroke) */}
            <motion.g
              animate={prefersReducedMotion ? undefined : { y: [0, 24, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Piston Crown */}
              <rect x="110" y="60" width="280" height="110" rx="3" fill="#232833" stroke="#5A6478" strokeWidth="2" />
              {/* Piston Compression Rings */}
              <rect x="108" y="70" width="284" height="4" fill="#94A3B8" />
              <rect x="108" y="80" width="284" height="4" fill="#94A3B8" />
              <rect x="108" y="90" width="284" height="6" fill="#F59E0B" />
              {/* Piston Skirt Recesses */}
              <rect x="130" y="110" width="40" height="50" rx="2" fill="#15181F" />
              <rect x="330" y="110" width="40" height="50" rx="2" fill="#15181F" />
              {/* Wrist Pin */}
              <circle cx="250" cy="125" r="22" fill="#3B4252" stroke="#717D96" strokeWidth="2" />
              <circle cx="250" cy="125" r="10" fill="#1A1D24" />
              {/* Connecting Rod Top */}
              <path d="M 238 145 L 230 230 L 270 230 L 262 145 Z" fill="#2E3440" stroke="#4C566A" strokeWidth="1.5" />
            </motion.g>
          </svg>
        )}

        {environment.id === "industrial-hydraulics" && (
          /* Industrial Hydraulics: Spool Valve & Dual-Acting High-Pressure Cylinder */
          <svg
            viewBox="0 0 500 240"
            className="w-full h-full p-4"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Valve Body Casing */}
            <rect x="60" y="40" width="380" height="150" rx="4" fill="#13171F" stroke="#2A3342" strokeWidth="2" />

            {/* Port Channels */}
            <rect x="120" y="20" width="26" height="25" fill="#0284C7" />
            <text x="133" y="16" textAnchor="middle" fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="bold">P</text>

            <rect x="237" y="20" width="26" height="25" fill="#1E293B" />
            <text x="250" y="16" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="monospace" fontWeight="bold">T</text>

            <rect x="354" y="20" width="26" height="25" fill="#0284C7" />
            <text x="367" y="16" textAnchor="middle" fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="bold">A</text>

            {/* Bore Sleeve */}
            <rect x="80" y="75" width="340" height="80" fill="#0A0E14" stroke="#1E293B" strokeWidth="1.5" />

            {/* Moving Hydraulic Spool Lands */}
            <motion.g
              animate={prefersReducedMotion ? undefined : { x: [-15, 15, -15] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Spool Shaft */}
              <rect x="60" y="108" width="380" height="14" fill="#475569" />
              {/* Land 1 */}
              <rect x="110" y="80" width="45" height="70" rx="2" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
              {/* Land 2 */}
              <rect x="227" y="80" width="45" height="70" rx="2" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
              {/* Land 3 */}
              <rect x="345" y="80" width="45" height="70" rx="2" fill="#334155" stroke="#64748B" strokeWidth="1.5" />

              {/* Anti-Wear Boundary Film Line on Spool Lands */}
              <rect x="110" y="77" width="45" height="3" fill="#F59E0B" />
              <rect x="110" y="150" width="45" height="3" fill="#F59E0B" />
              <rect x="227" y="77" width="45" height="3" fill="#F59E0B" />
              <rect x="227" y="150" width="45" height="3" fill="#F59E0B" />
            </motion.g>

            {/* High Pressure Fluid Flow Stream Vector */}
            <motion.path
              d="M 133 45 L 133 115 Q 180 135 235 115"
              stroke="#38BDF8"
              strokeWidth="3"
              strokeDasharray="6 4"
              animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -40] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        )}

        {environment.id === "textile-machinery" && (
          /* Textile: High-Speed Spindle & Low-Drag Zero-Stain Lubrication */
          <svg
            viewBox="0 0 500 240"
            className="w-full h-full p-4"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Center Spindle Shaft */}
            <rect x="238" y="15" width="24" height="210" fill="#334155" stroke="#64748B" strokeWidth="2" />
            <line x1="250" y1="15" x2="250" y2="225" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Spindle Bearings */}
            <rect x="190" y="55" width="120" height="40" rx="3" fill="#131B26" stroke="#253549" strokeWidth="1.5" />
            <rect x="190" y="145" width="120" height="40" rx="3" fill="#131B26" stroke="#253549" strokeWidth="1.5" />

            {/* Ball Bearing Array */}
            <circle cx="215" cy="75" r="10" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="1.5" />
            <circle cx="285" cy="75" r="10" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="1.5" />
            <circle cx="215" cy="165" r="10" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="1.5" />
            <circle cx="285" cy="165" r="10" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="1.5" />

            {/* Rotating Concentric Streamlines */}
            <motion.ellipse
              cx="250"
              cy="75"
              rx="60"
              ry="16"
              stroke="#94A3B8"
              strokeWidth="2"
              strokeDasharray="12 8"
              animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, 80] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            />
            <motion.ellipse
              cx="250"
              cy="165"
              rx="60"
              ry="16"
              stroke="#94A3B8"
              strokeWidth="2"
              strokeDasharray="12 8"
              animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, 80] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        )}

        {environment.id === "metal-machining" && (
          /* Metalworking: Tool Insert, Chip Formation & Flood Coolant Interface */
          <svg
            viewBox="0 0 500 240"
            className="w-full h-full p-4"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Moving Workpiece */}
            <rect x="40" y="110" width="420" height="90" fill="#1E2430" stroke="#374151" strokeWidth="2" />
            <line x1="40" y1="130" x2="460" y2="130" stroke="#4B5563" strokeDasharray="6 6" />

            {/* Carbide Cutting Insert */}
            <polygon points="280,30 350,30 290,110 230,110" fill="#D97706" stroke="#FBBF24" strokeWidth="2" />

            {/* Metal Chip Shearing Away */}
            <motion.path
              d="M 230 110 Q 200 80 205 45 Q 185 20 160 35"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="6"
              strokeLinecap="round"
              animate={prefersReducedMotion ? undefined : { pathLength: [0.8, 1, 0.8] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Flood Coolant Jet Stream */}
            <motion.path
              d="M 150 50 Q 200 70 232 108"
              stroke="#D97706"
              strokeWidth="4"
              strokeDasharray="8 4"
              animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -48] }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />

            {/* Tool-Workpiece Flash Contact Point */}
            <circle cx="230" cy="110" r="5" fill="#F59E0B" />
            <circle cx="230" cy="110" r="10" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 3" />

            {/* Boundary Film Shield Layer */}
            <line x1="40" y1="108" x2="230" y2="108" stroke="#F59E0B" strokeWidth="3" />
          </svg>
        )}

        {environment.id === "thermal-electrical" && (
          /* Thermal & Electrical: Thermic Boiler Coil & High-Voltage Dielectric Barrier */
          <svg
            viewBox="0 0 500 240"
            className="w-full h-full p-4"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Heat Exchanger Multi-Pass Coil Tubes */}
            <rect x="70" y="35" width="360" height="150" rx="6" fill="#111827" stroke="#2B3648" strokeWidth="2" />

            {/* Heat Transfer Oil Serpentine Pipe */}
            <path
              d="M 90 70 L 410 70 Q 430 70 430 95 Q 430 120 410 120 L 90 120 Q 70 120 70 145 Q 70 170 90 170 L 410 170"
              stroke="#EA580C"
              strokeWidth="14"
              strokeLinecap="round"
            />

            {/* Flowing Hot Oil Pulse */}
            <motion.path
              d="M 90 70 L 410 70 Q 430 70 430 95 Q 430 120 410 120 L 90 120 Q 70 120 70 145 Q 70 170 90 170 L 410 170"
              stroke="#F59E0B"
              strokeWidth="5"
              strokeDasharray="14 10"
              fill="none"
              animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -120] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />

            {/* High Voltage Dielectric Isolation Core */}
            <rect x="210" y="45" width="80" height="130" rx="3" fill="#1C1917" stroke="#EA580C" strokeWidth="1.5" />
          </svg>
        )}
      </div>
    </div>
  );
}

/* ========================================================================== */
/* MAIN "ABOUT KENZOIL" MASTER COMPONENT                                      */
/* ========================================================================== */
export default function AboutKenzoil() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSectorIndex, setActiveSectorIndex] = useState(0);
  const activeSector = PROTECTED_ENVIRONMENTS[activeSectorIndex];

  return (
    <div id="about-kenzoil" className="relative w-full bg-[#0A0C0F] text-offwhite overflow-hidden">
      {/* ================================================================== */}
      {/* 01. AMBIENT BRIDGE CONNECTING FROM CINEMATIC LOGO REVEAL           */}
      {/* ================================================================== */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-64 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(217, 138, 61, 0.15) 0%, rgba(2, 132, 199, 0.1) 40%, transparent 80%)",
        }}
      />

      {/* ================================================================== */}
      {/* 02. CHAPTER 1: BRAND MANIFESTO HERO                                */}
      {/* ================================================================== */}
      <section className="relative py-12 sm:py-16 md:py-20 border-b border-offwhite/10">
        <Container>
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-oil-gold/30 bg-oil-gold/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-oil-gold-light mb-4 sm:mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-oil-gold animate-pulse" />
            ABOUT KENZOIL
          </div>

          {/* Refined Editorial Manifesto Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] uppercase text-offwhite max-w-4xl">
            Engineered For
            <br />
            The Machines That
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-oil-gold via-amber-300 to-sky-400">
              Cannot Afford To Stop.
            </span>
          </h2>

          {/* Sub-Manifesto & Narrative Lead */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <p className="lg:col-span-7 text-base sm:text-lg md:text-xl text-offwhite/80 leading-relaxed font-normal">
              Industrial machinery does not stop because the shift ends. It stops
              when friction, thermal oxidation, and molecular wear win. We engineer
              the physical and chemical barrier that guarantees they do not.
            </p>

            <div className="lg:col-span-5 flex flex-col gap-1.5 text-xs font-mono text-offwhite/50 border-l border-offwhite/15 pl-4 sm:pl-5">
              <span className="text-oil-gold uppercase tracking-wider font-semibold">
                CORE OPERATIONAL IMPERATIVE
              </span>
              <span>LUBRICANTS • GREASES • SPECIALTY FLUIDS</span>
              <span>MANUFACTURED IN G.I.D.C. PANOLI, GUJARAT</span>
            </div>
          </div>
        </Container>
      </section>

      {/* ================================================================== */}
      {/* 03. THE CORE PURPOSE: EDITORIAL BRAND MANIFESTO & ACTIVE SYSTEM   */}
      {/* ================================================================== */}
      <section className="relative py-24 md:py-32 border-b border-offwhite/10 overflow-hidden bg-gradient-to-b from-transparent via-[#090C10] to-transparent">
        {/* Subtle Background Geometric Construction & Motion Trace */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
          {/* Faint Architectural Grid Fragment */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Precision Engineering Construction SVG */}
          <svg className="absolute inset-0 w-full h-full stroke-offwhite/[0.04] fill-none">
            <defs>
              <linearGradient id="core-purpose-trace" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
                <stop offset="30%" stopColor="#F59E0B" stopOpacity="0.5" />
                <stop offset="70%" stopColor="#EA580C" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Geometric Concentric Arcs */}
            <circle cx="85%" cy="40%" r="280" strokeWidth="0.75" strokeDasharray="3 9" />
            <circle cx="85%" cy="40%" r="380" strokeWidth="0.5" />
            <circle cx="85%" cy="40%" r="480" strokeWidth="0.5" strokeDasharray="6 12" />

            {/* Precision Crosshair Marks */}
            <path d="M 60 120 L 76 120 M 68 112 L 68 128" strokeWidth="1" stroke="rgba(245,158,11,0.25)" />
            <path d="M 850 80 L 866 80 M 858 72 L 858 88" strokeWidth="1" stroke="rgba(245,158,11,0.25)" />
            <path d="M 1200 450 L 1216 450 M 1208 442 L 1208 458" strokeWidth="1" stroke="rgba(245,158,11,0.25)" />

            {/* Subtle Motion Line: Thin Fluid Streamline Passing Across Section */}
            <motion.path
              d="M -100 240 C 300 240, 500 200, 800 220 C 1100 240, 1400 180, 1800 210"
              stroke="url(#core-purpose-trace)"
              strokeWidth="1.25"
              strokeDasharray="24 16"
              fill="none"
              animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -80] }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
          </svg>

          {/* Faint Atmospheric Fluid Glow */}
          <div className="absolute top-1/3 -left-20 w-96 h-96 rounded-full bg-amber-500/[0.03] blur-[120px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-sky-500/[0.02] blur-[140px]" />
        </div>

        <Container className="relative z-10">
          {/* Editorial Chapter Marker with Presence */}
          <div className="mb-10 sm:mb-14 flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-oil-gold font-bold">
              02 / MANIFESTO
            </span>
            <div className="h-px w-10 sm:w-16 bg-oil-gold/40" />
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-offwhite/50">
              THE CORE PURPOSE
            </h2>
          </div>

          {/* Statement & Abstract Active System Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left 8 Cols: Main Statement with High Typographic Tension */}
            <div className="lg:col-span-8 flex flex-col">
              <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.04] text-offwhite uppercase">
                Lubrication is <span className="text-transparent bg-clip-text bg-gradient-to-r from-offwhite via-offwhite to-offwhite/60">not an afterthought.</span>
              </h3>

              <div className="relative mt-6 sm:mt-8 pl-6 sm:pl-8 border-l-2 border-oil-gold/80">
                <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-offwhite/90 leading-snug">
                  It is the <span className="text-oil-gold font-bold">active lifeline</span> of heavy industrial motion.
                </p>
                <span className="block mt-2 text-xs font-mono uppercase tracking-[0.2em] text-offwhite/40">
                  Continuous Hydrodynamic Separation Under Severe Shear
                </span>
              </div>
            </div>

            {/* Right 4 Cols: Restrained Abstract "Active System" Visualization */}
            <div className="lg:col-span-4">
              <div className="relative w-full rounded-sm border border-white/[0.08] bg-gradient-to-b from-[#161B24] via-[#11141A] to-[#0A0C0F] p-5 backdrop-blur-sm shadow-xl">
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-3 border-b border-offwhite/10 text-[10px] font-mono text-offwhite/50">
                  <span className="flex items-center gap-1.5 text-offwhite/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-oil-gold" />
                    <span>LUBRICANT FILM SEPARATION</span>
                  </span>
                  <span className="text-oil-gold font-semibold">h ~ 1–10 µm</span>
                </div>

                {/* Abstract Metallic Boundary Surfaces & Laminar Amber Layer */}
                <div className="relative my-4 h-32 w-full rounded-xs bg-[#050608] border border-offwhite/10 overflow-hidden flex flex-col justify-between">
                  {/* Upper Metallic Surface */}
                  <div className="relative h-9 w-full bg-gradient-to-b from-[#2E333D] to-[#171A21] border-b border-offwhite/20 flex items-center justify-between px-3">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-offwhite/60">
                      Moving Boundary Plate
                    </span>
                    <span className="text-[9px] font-mono text-offwhite/40">→ v</span>
                  </div>

                  {/* Amber Fluid Shear Layer */}
                  <div className="relative flex-1 bg-gradient-to-r from-amber-500/20 via-amber-400/30 to-amber-500/20 flex items-center justify-center overflow-hidden">
                    {/* Animated Streamline */}
                    <motion.div
                      className="absolute inset-0 opacity-70"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(245,158,11,0.5) 21px, transparent 32px)",
                      }}
                      animate={prefersReducedMotion ? undefined : { x: [0, 48] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
                    />
                    <span className="relative z-10 font-mono text-[9px] uppercase tracking-widest text-oil-gold font-bold px-2 py-0.5 rounded-xs bg-charcoal/90 border border-oil-gold/30 shadow-sm">
                      Hydrodynamic Barrier
                    </span>
                  </div>

                  {/* Lower Stationary Metallic Surface */}
                  <div className="relative h-9 w-full bg-gradient-to-t from-[#2E333D] to-[#171A21] border-t border-offwhite/20 flex items-center justify-between px-3">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-offwhite/60">
                      Stationary Machine Surface
                    </span>
                    <span className="text-[9px] font-mono text-offwhite/40">v = 0</span>
                  </div>
                </div>

                {/* Footnote */}
                <div className="text-[10px] font-mono text-offwhite/40 flex items-center justify-between">
                  <span>ZERO ASPERITY CONTACT</span>
                  <span className="text-emerald-400 font-semibold">100% FLUID FILM</span>
                </div>
              </div>
            </div>

          </div>

          {/* Concise Supporting Copy: 2 Clean Editorial Paragraphs */}
          <div className="mt-12 pt-8 border-t border-offwhite/10 grid grid-cols-1 md:grid-cols-2 gap-8 text-base sm:text-lg text-offwhite/75 leading-relaxed font-normal">
            <p>
              At Kenzoil, lubricants are engineered as precision machinery elements. Formulated from premium Group II and III base stocks with targeted extreme-pressure additives, each fluid establishes an unbroken hydrodynamic barrier that isolates metal surfaces under intense shear.
            </p>
            <p>
              Synthesized at our dedicated blending and laboratory infrastructure in Panoli and Ankleshwar, our formulations stabilize thermal surges, prevent premature abrasive wear, and protect heavy industrial capital through continuous, non-stop operation.
            </p>
          </div>

          {/* Quiet, Elegant Facility Note */}
          <div className="mt-8 flex items-center gap-3 text-xs font-mono text-offwhite/50">
            <span className="h-1.5 w-1.5 rounded-full bg-oil-gold" />
            <span>Panoli G.I.D.C. Blending Facility • Ankleshwar Commercial HQ • Gujarat, India</span>
          </div>

        </Container>
      </section>

      {/* ================================================================== */}
      {/* 04. WHERE KENZOIL PROTECTS: HERO INDUSTRIAL VISUAL SYSTEM          */}
      {/* ================================================================== */}
      <section id="where-kenzoil-protects" className="relative py-12 sm:py-16 md:py-20 border-b border-offwhite/10 bg-gradient-to-b from-transparent via-[#0B0E14]/60 to-transparent">
        <Container>
          {/* Section Editorial Header */}
          <div className="max-w-3xl mb-6 sm:mb-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-0.5 w-6 bg-oil-gold" />
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-oil-gold font-semibold">
                OPERATIONAL REALMS
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight text-offwhite leading-[1.04]">
              Where Kenzoil Protects
            </h2>
            <p className="mt-2 text-sm sm:text-base text-offwhite/75 leading-relaxed">
              From high-torque freight powertrains to high-speed textile spindles, Kenzoil fluids maintain unbroken hydrodynamic separation across demanding operating environments.
            </p>
          </div>

          {/* Mobile Category Tab Selector */}
          <div className="lg:hidden flex overflow-x-auto gap-2 pb-3 mb-5 scrollbar-none">
            {PROTECTED_ENVIRONMENTS.map((item, idx) => {
              const isSelected = activeSectorIndex === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSectorIndex(idx)}
                  className={`px-3 py-1.5 rounded-xs text-[11px] font-mono uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? "bg-oil-gold text-obsidian font-bold shadow-md"
                      : "bg-[#11141A] text-offwhite/70 border border-white/10"
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>

          {/* Desktop & Tablet: Interactive Application List & Hero Visual Canvas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
            
            {/* Left 5 Columns: Interactive Application Items (Hover & Click Supported) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-2.5 h-full">
              {PROTECTED_ENVIRONMENTS.map((item, idx) => {
                const isHovered = activeSectorIndex === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveSectorIndex(idx)}
                    onFocus={() => setActiveSectorIndex(idx)}
                    onClick={() => setActiveSectorIndex(idx)}
                    className={`group w-full text-left transition-all duration-300 px-4 py-3 rounded-sm border cursor-pointer select-none flex-1 flex items-center ${
                      isHovered
                        ? "border-oil-gold/60 bg-[#161B24] shadow-[0_0_20px_rgba(245,158,11,0.1)] opacity-100"
                        : "border-white/[0.08] bg-[#11141A]/50 opacity-60 hover:opacity-90 hover:bg-[#11141A]"
                    }`}
                  >
                    <h3
                      className={`text-xs sm:text-sm lg:text-base font-semibold tracking-tight transition-colors ${
                        isHovered ? "text-offwhite font-bold" : "text-offwhite/85"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </button>
                );
              })}
            </div>

            {/* Right 7 Columns: Dynamic Hero Industrial Visual Canvas */}
            <div className="lg:col-span-7 flex flex-col h-full">
              <HeroEnvironmentVisual environment={activeSector} />
            </div>

          </div>
        </Container>
      </section>

      {/* ================================================================== */}
      {/* 06. TRUST & OPERATIONAL CREDIBILITY                                */}
      {/* ================================================================== */}
      <section className="relative py-20 md:py-28 border-b border-offwhite/10">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="border-l-2 border-oil-gold pl-5 sm:pl-6">
              <p className="font-mono text-3xl sm:text-4xl lg:text-5xl font-extrabold text-offwhite">
                8
              </p>
              <h4 className="mt-2 text-sm sm:text-base font-semibold text-offwhite">
                Formulation Categories
              </h4>
              <p className="mt-1 text-xs text-offwhite/60 leading-relaxed">
                Automotive, Industrial, Textile, Metalworking, Rubber Process, Transformer, White Oils, and Greases.
              </p>
            </div>

            <div className="border-l-2 border-sky-500 pl-5 sm:pl-6">
              <p className="font-mono text-3xl sm:text-4xl lg:text-5xl font-extrabold text-offwhite">
                100%
              </p>
              <h4 className="mt-2 text-sm sm:text-base font-semibold text-offwhite">
                Batch Kinematic Audit
              </h4>
              <p className="mt-1 text-xs text-offwhite/60 leading-relaxed">
                Every blending cycle audited for viscosity index stability, purity, and thermal resilience.
              </p>
            </div>

            <div className="border-l-2 border-amber-400 pl-5 sm:pl-6">
              <p className="font-mono text-3xl sm:text-4xl lg:text-5xl font-extrabold text-offwhite">
                G.I.D.C.
              </p>
              <h4 className="mt-2 text-sm sm:text-base font-semibold text-offwhite">
                Panoli &amp; Ankleshwar
              </h4>
              <p className="mt-1 text-xs text-offwhite/60 leading-relaxed">
                Dedicated manufacturing facility in Gujarat&apos;s primary heavy industrial corridor.
              </p>
            </div>

            <div className="border-l-2 border-emerald-400 pl-5 sm:pl-6">
              <p className="font-mono text-3xl sm:text-4xl lg:text-5xl font-extrabold text-offwhite">
                HEAVY
              </p>
              <h4 className="mt-2 text-sm sm:text-base font-semibold text-offwhite">
                Severe-Duty Engineering
              </h4>
              <p className="mt-1 text-xs text-offwhite/60 leading-relaxed">
                Engineered specifically for machinery operating under extreme loads, dust, and continuous heat.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ================================================================== */}
      {/* 07. CHAPTER 6: FUTURE VISION & VISUAL LOOP BACK TO LOGO IDENTITY    */}
      {/* ================================================================== */}
      <section className="relative py-20 md:py-28 border-b border-offwhite/10 overflow-hidden">
        {/* Subtle circular geometry echo */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-offwhite/5 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-dashed border-offwhite/5 pointer-events-none"
        />

        <Container className="relative z-10 text-center flex flex-col items-center">
          {/* Visual callback: Compact Kenzoil Logo with subtle breathing halo */}
          <div className="relative mb-6">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full blur-2xl opacity-40 scale-150 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 35% 50%, rgba(245, 158, 11, 0.4) 0%, transparent 60%), radial-gradient(circle at 65% 50%, rgba(2, 132, 199, 0.4) 0%, transparent 60%)",
              }}
            />
            <KenzoilLogo size={76} />
          </div>

          <span className="text-xs font-mono uppercase tracking-widest text-oil-gold">
            THE FUTURE OF LUBRICATION
          </span>

          <h3 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-offwhite max-w-2xl">
            Sustaining Industrial Momentum Into Tomorrow.
          </h3>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-offwhite/70 leading-relaxed">
            As modern machinery demands higher output, faster speeds, and reduced energy loss,
            Kenzoil continues to innovate low-friction, high-endurance formulations designed to keep
            enterprises moving without interruption.
          </p>
        </Container>
      </section>
    </div>
  );
}
