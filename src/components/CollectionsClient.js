"use client";

import { useMemo, useState } from "react";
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

  const visibleProducts = useMemo(() => {
    if (activeCategory === "all") return initialProducts;
    return initialProducts.filter((p) => p.category === activeCategory);
  }, [initialProducts, activeCategory]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8 pt-24 sm:pt-32 pb-12">
      <div className="max-w-2xl">
        <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-black/45">
          The Collection
        </p>
        <h1 className="font-editorial mt-2 sm:mt-3 text-3xl sm:text-5xl lg:text-6xl text-black leading-none">
          Tailored Essentials
        </h1>
        <p className="mt-3 sm:mt-4 text-xs sm:text-base text-black/60 leading-relaxed">
          Suits, midnight tuxedos, travel-ready business tailoring, Como silk
          ties, and Goodyear-welted loafers.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-6 sm:mt-10 flex flex-wrap gap-2 sm:gap-2.5">
        {FILTER_ORDER.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`pressable rounded-full px-3.5 py-1.5 sm:px-5 sm:py-2.5 text-[10px] sm:text-xs uppercase tracking-[0.18em] transition-all ${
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

      {/* Product Grid: 2 per row on mobile, 3 on desktop */}
      <div className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
        {visibleProducts.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
