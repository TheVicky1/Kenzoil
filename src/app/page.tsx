import Container from "@/components/Container";
import HeroSection from "@/components/hero/HeroSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import WhyKenzoil from "@/components/WhyKenzoil";
import CinematicLogoReveal from "@/components/CinematicLogoReveal";
import AboutKenzoil from "@/components/AboutKenzoil";
import GlowCarousel from "@/components/motion/GlowCarousel";
import { categories } from "@/lib/products";
import SectionHeading from "@/components/SectionHeading";

const carouselItems = categories.map((category, index) => ({
  slug: category.slug,
  name: category.name,
  index,
}));

export default function Home() {
  return (
    <div className="w-full bg-[#0A0C0F] text-offwhite selection:bg-oil-gold/30 selection:text-offwhite">
      {/* ==================================================================== */}
      {/* SIGNATURE 3D INDUSTRIAL HERO SECTION                                 */}
      {/* ==================================================================== */}
      <HeroSection />

      {/* ==================================================================== */}
      {/* OUR PRODUCTS — ORBITAL 3D CLASSIFICATION CAROUSEL                   */}
      {/* ==================================================================== */}
      <section className="relative bg-[#0A0C0F] border-t border-white/[0.06] overflow-hidden">
        {/* Soft Ambient Bridge Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] rounded-full bg-oil-gold/[0.025] blur-[150px]" />
        </div>

        <Container className="pt-16 sm:pt-20 md:pt-24">
          <SectionHeading title="OUR PRODUCTS" />
        </Container>

        <div className="mt-8 sm:mt-10 pb-14 sm:pb-18 md:pb-20">
          <GlowCarousel items={carouselItems} />
        </div>
      </section>

      {/* ==================================================================== */}
      {/* FEATURED PRODUCTS (REFINED DARK INDUSTRIAL SPOTLIGHT)                */}
      {/* ==================================================================== */}
      <FeaturedProducts />

      {/* ==================================================================== */}
      {/* WHY KENZOIL (3D SERPENTINE CONTINUOUS LUBRICATION CONDUIT)           */}
      {/* ==================================================================== */}
      <WhyKenzoil />

      {/* ==================================================================== */}
      {/* CINEMATIC LOGO REVEAL (320VH CONTINUOUS DARK SPATIAL EXPERIENCE)     */}
      {/* ==================================================================== */}
      <CinematicLogoReveal />

      {/* ==================================================================== */}
      {/* ABOUT KENZOIL (MANIFESTO & REAL-WORLD PROTECTED ENVIRONMENTS)        */}
      {/* ==================================================================== */}
      <AboutKenzoil />
    </div>
  );
}
