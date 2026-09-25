"use client";

import React, { useState, useRef, useEffect } from "react";
import { getSearchSuggestions } from "@/lib/productSearch";

interface ProductSearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectCategory?: (slug: string) => void;
}

export default function ProductSearchBar({
  searchQuery,
  onSearchChange,
  onSelectCategory,
}: ProductSearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Suggestions based on the current query
  const suggestions = searchQuery.trim().length >= 2 ? getSearchSuggestions(searchQuery) : [];

  // Close suggestions dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-3xl mx-auto">
      <div className="relative group">
        {/* Search Icon inside input */}
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-offwhite/50 group-focus-within:text-oil-gold transition-colors">
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </div>

        {/* Primary Search Input */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder="Search products, categories or applications..."
          aria-label="Search products, categories or applications"
          className="w-full rounded-xs border border-white/15 bg-[#0E1219] py-4 pl-12 pr-12 text-base sm:text-lg text-offwhite placeholder:text-offwhite/40 shadow-2xl transition-all focus:border-oil-gold focus:bg-[#121620] focus:outline-hidden focus:ring-1 focus:ring-oil-gold/30"
        />

        {/* Clear Search Button inside right */}
        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              onSearchChange("");
              setIsFocused(false);
            }}
            className="absolute inset-y-0 right-0 flex items-center pr-4 text-offwhite/40 hover:text-offwhite transition-colors cursor-pointer"
            aria-label="Clear search"
          >
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Live Suggestions Dropdown */}
      {isFocused && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 z-50 rounded-xs border border-white/15 bg-[#0E1219]/95 backdrop-blur-md shadow-2xl overflow-hidden divide-y divide-white/[0.06]">
          <div className="px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-offwhite/40 bg-[#07090D]">
            SUGGESTIONS
          </div>
          {suggestions.map((item, idx) => (
            <button
              key={`${item.type}-${item.slug}-${idx}`}
              type="button"
              onMouseDown={() => {
                if (item.type === "category" && onSelectCategory) {
                  onSelectCategory(item.slug);
                  onSearchChange("");
                } else {
                  onSearchChange(item.label);
                }
                setIsFocused(false);
              }}
              className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-white/[0.05] transition-colors cursor-pointer group"
            >
              <span className="text-sm font-medium text-offwhite group-hover:text-oil-gold transition-colors">
                {item.label}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-offwhite/40 group-hover:text-oil-gold/80">
                {item.type === "category" ? "Category" : "Product"}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
