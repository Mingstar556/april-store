"use client";

import Link from "next/link";
import { CATEGORY_LABELS, formatPrice } from "@/lib/catalog";
import { useBag } from "@/context/BagContext";

export default function ProductCard({ product }) {
  const { addItem } = useBag();

  return (
    <div className="group min-w-0 flex flex-col justify-between rounded-xl sm:rounded-[28px] border border-black/10 bg-white p-2.5 sm:p-5 shadow-editorial hover-lift transition-all duration-300">
      <div>
        <Link
          href={`/product/${product.slug}`}
          className="block relative aspect-[3/4] w-full overflow-hidden rounded-lg sm:rounded-[20px] bg-[#F4F3EF] border border-black/5"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="hidden sm:inline-block absolute top-3.5 left-3.5 glass-surface rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-black">
            {CATEGORY_LABELS[product.category] || product.category}
          </span>
        </Link>

        <div className="mt-2.5 sm:mt-5 px-0.5 sm:px-1">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-3">
            <Link
              href={`/product/${product.slug}`}
              className="font-editorial text-sm sm:text-xl lg:text-2xl leading-snug text-black hover:underline line-clamp-1"
            >
              {product.name}
            </Link>
            <span className="text-[11px] sm:text-sm font-semibold text-black shrink-0">
              {formatPrice(product.price_cents)}
            </span>
          </div>
          <p className="hidden sm:block mt-1.5 text-sm leading-relaxed text-black/60">
            {product.subtitle}
          </p>
        </div>
      </div>

      {/* Structured Box Footer */}
      <div className="mt-2.5 sm:mt-5 pt-2 sm:pt-4 border-t border-black/8 flex items-center justify-between gap-2 px-0.5 sm:px-1">
        <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em] text-black/45">
          {product.fit}
        </span>
        <button
          type="button"
          onClick={() => addItem(product, product.sizes[0] || "One Size")}
          className="pressable w-full sm:w-auto rounded-full bg-black px-2.5 sm:px-4 py-1.5 sm:py-2 text-[9px] sm:text-[11px] uppercase tracking-[0.18em] text-white"
        >
          Order
        </button>
      </div>
    </div>
  );
}
