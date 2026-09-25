<p align="center">
  <img src="public/images/brand/kenzoil-emblem.svg" width="160" alt="KenzOil Lubricants Emblem" />
</p>

<h1 align="center">KENZOIL LUBRICANTS</h1>

<p align="center">
  <strong>Next-Generation Severe-Duty Lubrication & Industrial Performance Platform</strong>
</p>

<p align="center">
  Engineered for high-torque freight powertrains, high-velocity textile spindles, extreme-pressure hydraulic systems, and severe-duty manufacturing environments.
</p>

<p align="center">
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16.3.5-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 16" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.2.8-blue?style=for-the-badge&logo=react&logoColor=white" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" /></a>
  <a href="https://www.framer.com/motion/"><img src="https://img.shields.io/badge/Framer_Motion-13.3-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" /></a>
  <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-0.186-000000?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js" /></a>
</p>

---

## 📋 Table of Contents

- [Executive Overview](#-executive-overview)
- [Core Engineering Imperative](#-core-engineering-imperative)
- [Key Platform Features](#-key-platform-features)
- [Tech Stack & Architecture](#-tech-stack--architecture)
- [Project Directory Layout](#-project-directory-layout)
- [Getting Started & Local Setup](#-getting-started--local-setup)
- [FormSubmit Enquiry Engine](#-formsubmit-enquiry-engine)
- [Formulation & Product Matrix](#-formulation--product-matrix)
- [Manufacturing Infrastructure](#-manufacturing-infrastructure)
- [Scripts & Build Commands](#-scripts--build-commands)
- [License & Legal](#-license--legal)

---

## 🏭 Executive Overview

**KenzOil Lubricants** is an industry-leading lubrication manufacturer based in the industrial heartland of Gujarat, India. Operating state-of-the-art blending facilities in **G.I.D.C. Panoli** and corporate headquarters in **Ankleshwar**, KenzOil synthesizes severe-duty automotive engine oils, industrial gear lubricants, high-pressure greases, and specialty chemical fluids.

This digital platform represents the enterprise web application for KenzOil, delivering an ultra-premium industrial experience, interactive 3D particle visualizations, real-time product specification engine, and an automated commercial inquiry workflow.

---

## ⚡ Core Engineering Imperative

Industrial machinery does not fail because a shift ends — it fails when molecular shear, thermal oxidation, and asperity contact break down fluid film boundaries. 

KenzOil formulates lubricants using premium **Group II & III base stocks** enriched with proprietary additive packages to establish an unbroken hydrodynamic barrier ($h \approx 1\text{--}10\,\mu\text{m}$) that insulates moving machine elements under extreme mechanical shear.

$$\text{Film Thickness }(h) \propto \frac{\eta \cdot v}{P_{\text{load}}}$$

- **Zero Metal-to-Metal Contact**: Continuous fluid separation under extreme load spikes.
- **Thermal Stabilization**: Prevents sludge buildup and viscosity shearing at temperatures exceeding $220^\circ\text{C}$.
- **Kinematic Auditing**: Every batch undergoes 100% kinematic viscosity and flash point verification.

---

## 🛠️ Key Platform Features

### 1. 🎨 Ultra-Premium Industrial UI/UX
- **Dark Industrial Design**: Engineered with HSL tailored dark palettes (`#060709`, `#0A0C0F`, `#161B24`), glassmorphic containers, and glowing amber accent highlights.
- **Unified Hero Banner Pattern**: Standardized, high-impact hero headers across Products, About, and Contact pages with tailored high-resolution industrial photography.

### 2. 🔍 Interactive Product Search & Specification Engine
- **Instant Category Filtering**: Real-time filtering across 8 distinct product lines (Automotive, Industrial, Textile, Metalworking, Greases, Rubber Process, Transformer, White Oils).
- **Full-Text Search Bar**: Instant querying by application keyword, viscosity grade, or product code.
- **Detailed Specification Cards**: Technical parameters, kinematic viscosity metrics, container sizes, and instant quote requesting.

### 3. 🌐 3D WebGL & Kinetic Visualizations
- **Interactive 3D Particle Canvas**: Powered by Three.js and `@react-three/fiber` for real-time fluid streamline motion.
- **Animated Mechanical Schematics**: SVG schematics illustrating hydrodynamic piston skirts, hydraulic spool valves, textile spindles, and carbide cutting coolant flows.

### 4. 📬 Automated FormSubmit AJAX Enquiry System
- **Serverless Submission**: Direct AJAX delivery targeting `patelmilan98980@gmail.com`.
- **Dual Location Support**: Integrated across Footer newsletter and Contact Enquiry desk.
- **User Feedback UI**: Loading spinners, success states, and anti-spam validation.

---

## 💻 Tech Stack & Architecture

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | [Next.js 16.3.5](https://nextjs.org/) | App Router, Server Components, Turbopack Compiler |
| **Runtime** | [Node.js](https://nodejs.org/) & React 19 | High-performance React Server Components |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | Strict type safety and complete interface definitions |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) | Modern utility-first CSS engine with PostCSS integration |
| **Animations** | [Framer Motion 13](https://www.framer.com/motion/) | Physics-driven scroll motion, spring transitions, and gestures |
| **3D Engine** | [Three.js](https://threejs.org/) | Canvas rendering for ambient industrial particles |
| **Integrations** | [FormSubmit API](https://formsubmit.co/) | Zero-backend AJAX email delivery |

---

## 📂 Project Directory Layout

```
Kenzoil/
├── public/
│   ├── favicon.svg                   # Vector SVG browser tab icon
│   ├── icon.svg                      # Metadata site emblem
│   ├── kenzoil-logo.svg              # Brand vector logo mark
│   └── images/                       # High-resolution production imagery
│       ├── about/                    # Facility & blending lab visuals
│       ├── brand/                    # Brand identity assets
│       ├── categories/               # Product category icons & visual thumbs
│       ├── contact/                  # Operations & control desk hero visuals
│       └── products/                 # Macro lubricant shearing hero background
├── src/
│   ├── app/                          # Next.js App Router structure
│   │   ├── about/                    # About KenzOil page route
│   │   ├── contact/                  # Technical & Commercial Contact page route
│   │   ├── products/                 # Product Catalog & Search page route
│   │   ├── globals.css               # Design system tokens & utility classes
│   │   ├── icon.svg                  # App Router dynamic icon definition
│   │   ├── layout.tsx                # Master root layout (Nav, Footer, Fonts)
│   │   └── page.tsx                  # Homepage route
│   ├── components/                   # Modular React components
│   │   ├── about/                    # AboutHero & manifesto sub-components
│   │   ├── contact/                  # ContactHero, EnquiryForm, Locations, Maps
│   │   ├── hero/                     # Homepage Hero & 3D Visualizer Canvas
│   │   ├── motion/                   # Reusable Framer Motion wrapper components
│   │   ├── products/                 # ProductHero, ProductCard, CategoryBar, Search
│   │   ├── AboutKenzoil.tsx          # Master "Where Kenzoil Protects" section
│   │   ├── ContactForm.tsx           # Standalone AJAX Enquiry Form
│   │   ├── Container.tsx             # Centered responsive layout wrapper
│   │   ├── FeaturedProducts.tsx      # Homepage product carousel & grid
│   │   ├── Footer.tsx                # Master enterprise footer with FormSubmit
│   │   ├── KenzoilLogo.tsx           # Reusable SVG logo brand component
│   │   ├── Nav.tsx                   # Sticky top navigation bar
│   │   └── WhyKenzoil.tsx            # Core value proposition & pipe animation
│   └── lib/                          # Helper utilities, constants, & data stores
├── logo_official.svg                 # Master official vector logo file
├── next.config.ts                    # Next.js framework configuration
├── package.json                      # Project dependencies and npm scripts
├── postcss.config.mjs                # PostCSS build configuration
├── tsconfig.json                     # TypeScript compiler options
└── README.md                         # Enterprise platform documentation
```

---

## 🚀 Getting Started & Local Setup

### Prerequisites

Ensure you have the following installed on your development machine:
- **Node.js**: `v18.17.0` or higher
- **npm**: `v9.0.0` or higher (or `pnpm` / `bun`)

### 1. Clone the Repository

```bash
git clone https://github.com/TheVicky1/Kenzoil.git
cd Kenzoil
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

To launch the local development environment:

```bash
npm run dev
```

> **Note**: The dev server is configured to run on port **`3005`** (`http://localhost:3005`) to prevent port collisions with other local services.

---

## 📬 FormSubmit Enquiry Engine

The application incorporates a serverless AJAX email integration powered by FormSubmit. Submissions are processed asynchronously without page reloads:

```typescript
const response = await fetch("https://formsubmit.co/ajax/patelmilan98980@gmail.com", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
  body: JSON.stringify({
    name,
    email,
    phone,
    requirement,
    message,
    _subject: "New KenzOil Commercial Enquiry",
  }),
});
```

All inquiries automatically route to **`patelmilan98980@gmail.com`**.

---

## 📊 Formulation & Product Matrix

| Category | Primary Applications | Key Performance Metric |
| :--- | :--- | :--- |
| **Automotive Lubricants** | Freight Powertrains, Heavy Diesel Engines, Commercial Fleets | High Viscosity Index Stability ($>140$) |
| **Industrial Oils** | Hydraulic Systems, Heavy Spur/Bevel Gearboxes, Turbines | ISO VG 32--460 Anti-Wear Protection |
| **Textile Machinery Oils** | High-Velocity Spindles, Knitting Machinery | Low-Drag Zero-Stain Fluid Separation |
| **Metalworking Fluids** | CNC Machining, Milling, Cutting & Stamping Operations | Superior Emulsification & Tool Heat Dissipation |
| **High-Pressure Greases** | Heavy Duty Bearings, Earthmoving Equipment, Chassis | NLGI 2/3 Lithium Complex Extreme Pressure |
| **Transformer Oils** | High-Voltage Electrical Isolation & Cooling | Dielectric Breakdown Voltage $>60\,\text{kV}$ |
| **White Oils & Process** | Rubber Manufacturing, Pharmaceuticals, Plastics | High Purity USP/BP Mineral Oil Standards |

---

## 🏭 Manufacturing Infrastructure

- **Blending Plant**: G.I.D.C. Panoli, District Bharuch, Gujarat, India.
- **Commercial HQ**: Ankleshwar, District Bharuch, Gujarat, India.
- **Testing Standards**: ASTM & ISO certified laboratory testing for kinematic viscosity, flash point, pour point, copper strip corrosion, and four-ball wear scar measurement.

---

## ⚙️ Scripts & Build Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server on `http://localhost:3005` |
| `npm run build` | Compiles an optimized production build using Turbopack |
| `npm run start` | Launches the built production server |
| `npm run lint` | Executes ESLint to verify code quality and formatting |

---

## 📜 License & Legal

Copyright © 2026 **KenzOil Lubricants**. All rights reserved.

Manufactured & Distributed by KenzOil Lubes, Panoli G.I.D.C. & Ankleshwar, Gujarat, India.
