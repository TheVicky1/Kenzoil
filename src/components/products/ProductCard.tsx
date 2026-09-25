"use client";

import React from "react";
import Image from "next/image";
import { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  onExplore: (product: Product) => void;
  isFeatured?: boolean;
}

export default function ProductCard({
  product,
  onExplore,
  isFeatured = false,
}: ProductCardProps) {
  // Primary specification or grade
  const primaryGrade = product.grades && product.grades.length > 0 ? product.grades[0] : null;

  return (
    <article
      className={`group relative flex flex-col rounded-sm border border-white/[0.08] bg-[#0E1219] transition-all duration-300 hover:border-oil-gold/45 hover:bg-[#121620] hover:-translate-y-1 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.85),0_0_24px_-4px_rgba(217,138,61,0.20)] overflow-hidden ${
        isFeatured ? "md:col-span-2 md:flex-row md:items-stretch" : ""
      }`}
    >
      {/* Product Image */}
      <div
        className={`relative overflow-hidden bg-[#0A0C0F] ${
          isFeatured
            ? "w-full md:w-[45%] h-56 md:h-auto min-h-[220px]"
            : "w-full h-52 sm:h-56"
        }`}
      >
        <Image
          src={product.image}
          alt={`${product.name} industrial lubricant application`}
          fill
          sizes={isFeatured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Ambient Dark Gradient Wash */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1219] via-transparent to-black/30 pointer-events-none" />

        {/* Top Badges: Primary Grade & Featured Badge */}
        {(product.badge || primaryGrade) && (
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
            {product.badge ? (
              <span className="rounded-xs border border-oil-gold/40 bg-[#060709]/90 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-oil-gold-light backdrop-blur-md">
                {product.badge}
              </span>
            ) : <span />}

            {primaryGrade && (
              <span className="rounded-xs border border-white/15 bg-[#060709]/90 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-offwhite/90 backdrop-blur-md">
                {primaryGrade}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Product Content Details: Name + What it is + Action */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {/* Primary Heading: Strongest text on the card */}
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-offwhite group-hover:text-oil-gold transition-colors leading-snug">
            {product.name}
          </h3>

          {/* One Short Supporting Line: What it is */}
          <p className="mt-2 text-xs sm:text-sm text-offwhite/75 line-clamp-2 leading-relaxed">
            {product.subtitle}
          </p>
        </div>

        {/* Action Button */}
        <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
          <button
            type="button"
            onClick={() => onExplore(product)}
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-oil-gold group-hover:text-amber-300 transition-colors cursor-pointer"
          >
            <span>VIEW SPECIFICATIONS</span>
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
