"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { CATEGORY_LABELS } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";

const FILTER_ORDER = [
  "all",
  "suit",
  "tuxedo",
  "business-suit",
  "tie",
  "loafer",
];

export default function CollectionsClient({ initialProducts, initialCategory }) {
  const [activeCategory, setActiveCategory] = useState(
    FILTER_ORDER.includes(initialCategory) ? initialCategory : "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const visibleProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialProducts.filter((p) => {
      const matchesCat =
        activeCategory === "all" || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.subtitle && p.subtitle.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q) ||
        (p.fit && p.fit.toLowerCase().includes(q))
      );
    });
  }, [initialProducts, activeCategory, searchQuery]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8 pt-24 sm:pt-32 pb-16">
      <div className="max-w-2xl mx-auto sm:mx-0 text-center sm:text-left">
        <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-black/45">
          The Collection
        </p>
        <h1 className="font-editorial mt-2 sm:mt-3 text-4xl sm:text-5xl lg:text-6xl text-black leading-none">
          Tailored Essentials
        </h1>
        <p className="mt-3 sm:mt-4 text-xs sm:text-base text-black/60 leading-relaxed">
          Suits, midnight tuxedos, travel-ready business tailoring, Como silk
          ties, and Goodyear-welted loafers.
        </p>
      </div>

      {/* Search Bar */}
      <div className="mt-6 sm:mt-8 max-w-md mx-auto sm:mx-0">
        <div className="relative flex items-center">
          <Search
            size={15}
            className="pointer-events-none absolute left-4 text-black/40"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search suits, tuxedos, ties, loafers..."
            aria-label="Search products"
            className="min-h-[44px] w-full rounded-full border border-black/12 bg-white pl-10 pr-10 py-2.5 text-sm text-black placeholder:text-black/40 outline-none focus:border-black transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="pressable absolute right-2 flex h-8 w-8 items-center justify-center rounded-full text-black/45 hover:bg-black/5 hover:text-black"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-4 sm:mt-6 flex flex-wrap justify-center sm:justify-start gap-2 sm:gap-2.5">
        {FILTER_ORDER.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`pressable min-h-[38px] rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.18em] ${
                active
                  ? "bg-black text-white shadow-[0_14px_30px_-10px_rgba(0,0,0,0.4)]"
                  : "border border-black/12 bg-white text-black/75 hover:border-black/35"
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          );
        })}
      </div>

      {/* Product Grid: Taobao-style staggered 2-col on mobile, 3-col on desktop */}
      {visibleProducts.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-black/8 bg-white p-10 text-center shadow-editorial">
          <p className="font-editorial text-2xl text-black">
            No matching pieces found.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("all");
            }}
            className="pressable mt-5 inline-flex min-h-[40px] items-center justify-center rounded-full bg-black px-6 py-2 text-xs uppercase tracking-[0.18em] text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8 pb-8 lg:pb-0 [&>*:nth-child(even)]:translate-y-5 sm:[&>*:nth-child(even)]:translate-y-7 lg:[&>*:nth-child(even)]:translate-y-0">
          {visibleProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
