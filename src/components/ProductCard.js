"use client";

import Link from "next/link";
import { CATEGORY_LABELS, formatPrice } from "@/lib/catalog";
import { useBag } from "@/context/BagContext";

export default function ProductCard({ product }) {
  const { addItem } = useBag();

  return (
    <div className="group flex flex-col justify-between rounded-[28px] border border-black/10 bg-white p-5 shadow-editorial hover-lift transition-all duration-300">
      <div>
        <Link
          href={`/product/${product.slug}`}
          className="block relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[#F4F3EF] border border-black/5"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute top-3.5 left-3.5 glass-surface rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-black">
            {CATEGORY_LABELS[product.category] || product.category}
          </span>
        </Link>

        <div className="mt-5 px-1">
          <div className="flex items-baseline justify-between gap-3">
            <Link
              href={`/product/${product.slug}`}
              className="font-editorial text-2xl leading-snug text-black hover:underline"
            >
              {product.name}
            </Link>
            <span className="text-sm font-semibold text-black shrink-0">
              {formatPrice(product.price_cents)}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-black/60">
            {product.subtitle}
          </p>
        </div>
      </div>

      {/* Structured Box Footer */}
      <div className="mt-5 pt-4 border-t border-black/8 flex items-center justify-between gap-3 px-1">
        <span className="text-[11px] uppercase tracking-[0.16em] text-black/45">
          {product.fit}
        </span>
        <button
          type="button"
          onClick={() => addItem(product, product.sizes[0] || "One Size")}
          className="pressable rounded-full bg-black px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-white"
        >
          Order
        </button>
      </div>
    </div>
  );
}
