"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/products";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  // Handle ESC key to close modal
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      {/* Backdrop overlay with heavy blur */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#060709]/85 backdrop-blur-md transition-opacity"
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl border border-white/[0.12] bg-[#0A0C0F] shadow-[0_24px_70px_rgba(0,0,0,0.95),0_0_40px_rgba(217,138,61,0.18)] transition-all">
        {/* Top Metallic Bar & Close Button */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-[#0A0C0F]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-oil-gold animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-oil-gold-light">
              PRODUCT SPECIFICATIONS
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md border border-white/10 p-1.5 text-offwhite/60 hover:border-white/25 hover:bg-white/[0.05] hover:text-white transition-all"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Header & Product Presentation */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Visual Frame */}
            <div className="md:col-span-5 relative h-64 md:h-72 w-full rounded-lg border border-white/[0.1] bg-[#11141A] overflow-hidden shadow-inner">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C0F] via-transparent to-transparent pointer-events-none" />

              {/* Corner Metadata Badge */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                {product.badge && (
                  <span className="rounded-xs border border-oil-gold/40 bg-[#060709]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-oil-gold-light">
                    {product.badge}
                  </span>
                )}
                <span className="rounded-xs border border-white/15 bg-[#060709]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-offwhite/80">
                  {product.category}
                </span>
              </div>
            </div>

            {/* Product Overview Text */}
            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-oil-gold">
                    {product.category} Suite
                  </span>
                  {product.grades && product.grades.map((grade, idx) => (
                    <span
                      key={idx}
                      className="rounded-xs border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-offwhite/80"
                    >
                      {grade}
                    </span>
                  ))}
                </div>

                <h2
                  id="modal-product-title"
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
                >
                  {product.name}
                </h2>
                <p className="mt-1 font-mono text-xs text-offwhite/60">
                  {product.subtitle}
                </p>

                {/* Original Description Preserved Verbatim */}
                <div className="mt-4 rounded-md border border-white/[0.06] bg-white/[0.015] p-4">
                  <h4 className="font-mono text-[10px] uppercase tracking-wider text-offwhite/40 mb-1">
                    Formulation Narrative
                  </h4>
                  <p className="text-sm leading-relaxed text-offwhite/80">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Machinery & Equipment Compatibility */}
              <div className="mt-4">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-offwhite/50 mb-2">
                  Primary Application Hardware
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {product.applications.map((app, idx) => (
                    <span
                      key={idx}
                      className="rounded-xs border border-oil-gold/30 bg-oil-gold/[0.06] px-2.5 py-1 font-mono text-xs text-oil-gold-light"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Key Performance Benefits Grid */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-mono text-xs text-oil-gold font-semibold uppercase tracking-widest">
                Key Performance Advantages
              </span>
              <div className="h-px flex-1 bg-white/[0.08]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.keyBenefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-white/[0.08] bg-[#11141A] p-4 transition-colors hover:border-oil-gold/30"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-xs bg-oil-gold/15 font-mono text-[10px] font-bold text-oil-gold">
                      0{idx + 1}
                    </span>
                    <h4 className="font-semibold text-sm text-white">
                      {benefit.title}
                    </h4>
                  </div>
                  <p className="text-xs leading-relaxed text-offwhite/70 pl-7">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-mono text-xs text-oil-gold font-semibold uppercase tracking-widest">
                Technical Specifications
              </span>
              <div className="h-px flex-1 bg-white/[0.08]" />
            </div>

            <div className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#0E1116]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                    <th className="py-3 px-4 font-mono text-xs uppercase tracking-wider text-offwhite/50">
                      Standard Test Parameter
                    </th>
                    <th className="py-3 px-4 font-mono text-xs uppercase tracking-wider text-oil-gold-light text-right">
                      Certified Value
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {product.specs.map((spec, idx) => (
                    <tr
                      key={idx}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="py-3 px-4 font-medium text-xs sm:text-sm text-offwhite/80">
                        {spec.label}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs sm:text-sm font-semibold text-white text-right">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Download Documents & Commercial Inquiry Bar */}
          <div className="rounded-lg border border-oil-gold/25 bg-gradient-to-r from-oil-gold/[0.08] via-transparent to-transparent p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-semibold text-sm text-white">
                Technical Data Sheet & Procurement
              </h4>
              <p className="text-xs text-offwhite/60 mt-0.5">
                Full physical analysis, viscosity charts, and volume container options available.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => {
                  alert(`Downloading technical specification dossier for ${product.name}`);
                }}
                className="inline-flex items-center gap-1.5 rounded-xs border border-white/20 bg-white/[0.05] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-white hover:border-oil-gold/60 hover:bg-oil-gold/10 hover:text-oil-gold-light transition-all"
              >
                <span>Download PDS</span>
                <span aria-hidden="true">↓</span>
              </button>

              <Link
                href={`/contact?product=${encodeURIComponent(product.slug)}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-xs bg-oil-gold px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-charcoal hover:bg-oil-gold-light transition-colors"
              >
                <span>Request Quotation</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
