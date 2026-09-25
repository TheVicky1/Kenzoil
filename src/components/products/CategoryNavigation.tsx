"use client";

import React, { useRef } from "react";
import Container from "@/components/Container";
import { Category } from "@/lib/products";

interface CategoryNavigationProps {
  categories: Category[];
  activeCategory: string;
  onSelectCategory: (slug: string) => void;
  productCounts: Record<string, number>;
  totalCount: number;
}

export default function CategoryNavigation({
  categories,
  activeCategory,
  onSelectCategory,
  productCounts,
  totalCount,
}: CategoryNavigationProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <nav
      aria-label="Product categories"
      className="sticky top-[57px] sm:top-[65px] z-40 w-full border-b border-white/[0.08] bg-[#0A0C0F]/95 backdrop-blur-md transition-all shadow-md"
    >
      <Container className="px-3 sm:px-6">
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-3 no-scrollbar scroll-smooth"
        >
          {/* ALL Tab */}
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className={`group relative flex items-center gap-2 whitespace-nowrap rounded-xs px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === "all"
                ? "bg-white/[0.08] text-offwhite font-bold"
                : "text-offwhite/60 hover:bg-white/[0.03] hover:text-offwhite"
            }`}
          >
            <span>ALL</span>
            <span
              className={`rounded-xs px-1.5 py-0.5 text-[10px] ${
                activeCategory === "all"
                  ? "bg-oil-gold/20 text-oil-gold font-semibold"
                  : "bg-white/[0.04] text-offwhite/40"
              }`}
            >
              {totalCount}
            </span>

            {/* Active Amber Underline */}
            {activeCategory === "all" && (
              <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-oil-gold" />
            )}
          </button>

          <div className="h-4 w-px bg-white/[0.1] mx-1 shrink-0" />

          {/* Category Tabs */}
          {categories.map((category) => {
            const isActive = activeCategory === category.slug;
            const count = productCounts[category.slug] || 0;

            // Canonical clean uppercase category names as requested
            const categoryLabels: Record<string, string> = {
              "automotive": "AUTOMOTIVE",
              "industrial": "INDUSTRIAL",
              "textile": "TEXTILE",
              "metal-working": "METAL WORKING",
              "rubber-process": "RUBBER PROCESS",
              "transformer": "TRANSFORMER",
              "white-oil": "WHITE OIL",
              "grease": "GREASE",
            };
            const cleanName = categoryLabels[category.slug] || category.name.toUpperCase();

            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => onSelectCategory(category.slug)}
                className={`group relative flex items-center gap-2 whitespace-nowrap rounded-xs px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? "bg-white/[0.08] text-offwhite font-bold"
                    : "text-offwhite/60 hover:bg-white/[0.03] hover:text-offwhite"
                }`}
              >
                <span>{cleanName}</span>

                {count > 0 ? (
                  <span
                    className={`rounded-xs px-1.5 py-0.5 text-[10px] ${
                      isActive
                        ? "bg-oil-gold/20 text-oil-gold font-semibold"
                        : "bg-white/[0.04] text-offwhite/40"
                    }`}
                  >
                    {count}
                  </span>
                ) : null}

                {/* Active Amber Underline */}
                {isActive && (
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-oil-gold" />
                )}
              </button>
            );
          })}
        </div>
      </Container>
    </nav>
  );
}
