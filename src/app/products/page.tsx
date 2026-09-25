"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Container from "@/components/Container";
import FadeUp from "@/components/motion/FadeUp";
import {
  categories,
  products,
  Product,
} from "@/lib/products";
import { searchProducts, searchCategories } from "@/lib/productSearch";
import ProductHero from "@/components/products/ProductHero";
import CategoryNavigation from "@/components/products/CategoryNavigation";
import CategoryIntro from "@/components/products/CategoryIntro";
import ProductCard from "@/components/products/ProductCard";
import ProductDetailModal from "@/components/products/ProductDetailModal";
import ConsultationCard from "@/components/products/ConsultationCard";

function ProductsView() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Compute counts per category
  const productCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    categories.forEach((cat) => {
      counts[cat.slug] = products.filter((p) => p.category === cat.slug).length;
    });
    return counts;
  }, []);

  // Filtered and ranked products based on weighted relevance search engine
  const searchFilteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const allMatches = searchProducts(searchQuery, products, categories);
    if (activeCategory === "all") return allMatches;
    return allMatches.filter((p) => p.category === activeCategory);
  }, [searchQuery, activeCategory]);

  // Categories matching search query (for custom categories like Grease, Transformer Oil, etc.)
  const matchedCategories = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchCategories(searchQuery, categories);
  }, [searchQuery]);

  const activeCatObj = useMemo(() => {
    return categories.find((c) => c.slug === activeCategory) || null;
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-[#060709] text-offwhite selection:bg-oil-gold selection:text-charcoal relative">
      {/* Background Engineering Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute top-[20%] -left-40 h-[600px] w-[600px] rounded-full bg-amber-500/[0.025] blur-[160px]" />
        <div className="absolute top-[60%] -right-40 h-[700px] w-[700px] rounded-full bg-sky-500/[0.02] blur-[180px]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative z-10">
        {/* 1. Cinematic Hero Section with Prominent Central Search */}
        <ProductHero
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            setSearchQuery(q);
          }}
          onSelectCategory={(slug) => {
            setActiveCategory(slug);
            setSearchQuery("");
            const showcaseEl = document.getElementById("showcase-start");
            if (showcaseEl) {
              const yOffset = -120;
              const y = showcaseEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
              window.scrollTo({ top: y, behavior: "smooth" });
            }
          }}
        />

        {/* 2. Sticky Category Selector Navigation */}
        <CategoryNavigation
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={(slug) => {
            setActiveCategory(slug);
            setSearchQuery("");
            // Smooth scroll to top of showcase area
            const showcaseEl = document.getElementById("showcase-start");
            if (showcaseEl) {
              const yOffset = -120;
              const y = showcaseEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
              window.scrollTo({ top: y, behavior: "smooth" });
            }
          }}
          productCounts={productCounts}
          totalCount={products.length}
        />

        {/* 3. Product Showcase Main Stage */}
        <main id="showcase-start" className="py-12 sm:py-16 md:py-20">
          <Container>
            {/* Search Results Mode */}
            {searchFilteredProducts !== null ? (
              <div>
                {/* Search Results Header */}
                <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-offwhite/50">
                      SEARCH RESULTS
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                      &ldquo;{searchQuery}&rdquo;
                      {activeCategory !== "all" && activeCatObj && (
                        <span className="ml-2 text-sm sm:text-base font-normal text-oil-gold">
                          in {activeCatObj.name}
                        </span>
                      )}
                    </h2>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-oil-gold font-semibold uppercase tracking-wider">
                      {searchFilteredProducts.length}{" "}
                      {searchFilteredProducts.length === 1 ? "PRODUCT FOUND" : "PRODUCTS FOUND"}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setActiveCategory("all");
                      }}
                      className="font-mono text-xs text-offwhite/70 hover:text-white underline underline-offset-4 cursor-pointer"
                    >
                      Clear Search
                    </button>
                  </div>
                </div>

                {/* Results Grid */}
                {searchFilteredProducts.length > 0 ? (
                  <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {searchFilteredProducts.map((product) => (
                        <ProductCard
                          key={product.slug}
                          product={product}
                          onExplore={setSelectedProduct}
                        />
                      ))}
                    </div>

                    {/* Also show matched categories without off-the-shelf products if any */}
                    {matchedCategories
                      .filter((c) => !products.some((p) => p.category === c.slug))
                      .map((category) => (
                        <div key={category.slug} className="mt-12 pt-8 border-t border-white/[0.08]">
                          <div className="mb-4">
                            <span className="font-mono text-xs uppercase tracking-wider text-oil-gold font-semibold">
                              MATCHED CATEGORY
                            </span>
                            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1 uppercase">
                              {category.name}
                            </h3>
                          </div>
                          <ConsultationCard category={category} />
                        </div>
                      ))}
                  </div>
                ) : matchedCategories.length > 0 ? (
                  /* Case where search matched a custom category (e.g. Grease, Transformer) */
                  <div className="space-y-10">
                    {matchedCategories.map((category) => (
                      <div key={category.slug}>
                        <div className="mb-4">
                          <span className="font-mono text-xs uppercase tracking-wider text-oil-gold font-semibold">
                            MATCHED CATEGORY
                          </span>
                          <h3 className="text-xl sm:text-2xl font-bold text-white mt-1 uppercase">
                            {category.name}
                          </h3>
                        </div>
                        <ConsultationCard category={category} />
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Clean Minimal No-Results State */
                  <div className="rounded-lg border border-white/[0.08] bg-[#0E1219] p-10 sm:p-14 text-center max-w-lg mx-auto">
                    <h3 className="text-xl font-bold text-white uppercase tracking-tight">
                      No Products Found
                    </h3>
                    <p className="mt-2 text-sm text-offwhite/70 leading-relaxed">
                      Try searching for another product name, category, or application (e.g. Industrial, Diesel, 15W40).
                    </p>
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery("");
                          setActiveCategory("all");
                        }}
                        className="rounded-xs border border-white/20 bg-white/[0.04] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-offwhite hover:border-white/40 hover:text-white transition-all cursor-pointer"
                      >
                        Clear Search
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : activeCategory === "all" ? (
              /* All Categories View */
              <div className="space-y-20">
                {categories.map((category) => {
                  const catProducts = products.filter((p) => p.category === category.slug);
                  const count = catProducts.length;

                  return (
                    <section
                      key={category.slug}
                      id={category.slug}
                      className="scroll-mt-36"
                    >
                      <CategoryIntro category={category} count={count} />

                      {count > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {catProducts.map((product, idx) => (
                            <ProductCard
                              key={product.slug}
                              product={product}
                              onExplore={setSelectedProduct}
                              isFeatured={product.featured && idx === 0}
                            />
                          ))}
                        </div>
                      ) : (
                        <ConsultationCard category={category} />
                      )}
                    </section>
                  );
                })}
              </div>
            ) : (
              /* Single Selected Category View */
              <div>
                {activeCatObj && (
                  <CategoryIntro
                    category={activeCatObj}
                    count={productCounts[activeCatObj.slug] || 0}
                  />
                )}

                {productCounts[activeCategory] > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products
                      .filter((p) => p.category === activeCategory)
                      .map((product, idx) => (
                        <ProductCard
                          key={product.slug}
                          product={product}
                          onExplore={setSelectedProduct}
                          isFeatured={product.featured && idx === 0}
                        />
                      ))}
                  </div>
                ) : (
                  activeCatObj && <ConsultationCard category={activeCatObj} />
                )}
              </div>
            )}
          </Container>
        </main>

        {/* 4. Bottom Technical Consultation */}
        <section className="border-t border-white/[0.08] bg-gradient-to-b from-[#080A0D] to-[#040507] py-16 md:py-20">
          <Container>
            <FadeUp className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#0E1219] p-8 sm:p-12">
              <div
                aria-hidden="true"
                className="absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-oil-gold/[0.05] blur-[120px] pointer-events-none"
              />

              <div className="relative z-10 max-w-3xl">
                <span className="font-mono text-xs uppercase tracking-wider text-oil-gold font-semibold">
                  TECHNICAL CONSULTATION
                </span>

                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">
                  Need a Technical Dossier or Bulk Fleet Supply Quote?
                </h2>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-offwhite/75 font-normal">
                  Our lubricant engineers assist commercial transport directors, textile mill managers, and plant operations engineers with viscosity optimization, oil condition monitoring, and custom batch delivery schedules.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xs bg-oil-gold px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-charcoal hover:bg-oil-gold-light transition-all shadow-md"
                  >
                    <span>Connect with Technical Team</span>
                    <span aria-hidden="true">→</span>
                  </Link>

                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-xs border border-white/20 bg-white/[0.03] px-5 py-3 font-mono text-xs uppercase tracking-wider text-offwhite hover:border-white/40 hover:text-white transition-all"
                  >
                    <span>Explore Manufacturing Process</span>
                  </Link>
                </div>
              </div>
            </FadeUp>
          </Container>
        </section>
      </div>

      {/* 5. Interactive Product Deep-Dive Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#060709] flex items-center justify-center">
          <div className="font-mono text-xs uppercase tracking-widest text-oil-gold">
            Loading KenzOil Product Showroom...
          </div>
        </div>
      }
    >
      <ProductsView />
    </Suspense>
  );
}
