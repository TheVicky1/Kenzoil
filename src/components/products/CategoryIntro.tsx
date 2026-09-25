"use client";

import React from "react";
import FadeUp from "@/components/motion/FadeUp";
import { Category } from "@/lib/products";

interface CategoryIntroProps {
  category: Category;
  count: number;
}

export default function CategoryIntro({ category, count }: CategoryIntroProps) {
  return (
    <div className="border-b border-white/[0.08] pb-6 mb-8">
      <FadeUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-offwhite uppercase">
            {category.name}
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-offwhite/75 leading-relaxed font-normal">
            {category.tagline}
          </p>
        </div>

        <div className="font-mono text-xs text-oil-gold uppercase tracking-wider shrink-0 font-semibold">
          {count > 0 ? `${count} FORMULATION${count > 1 ? "S" : ""}` : "CUSTOM SPECIFICATIONS"}
        </div>
      </FadeUp>
    </div>
  );
}
