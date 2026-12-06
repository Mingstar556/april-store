"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ArrowLeft } from "lucide-react";
import { CATEGORY_LABELS, formatPrice } from "@/lib/catalog";
import { useBag } from "@/context/BagContext";

export default function ProductDetailClient({ product }) {
  const { addItem } = useBag();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "48");
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8 pt-28 pb-16">
      <Link
        href="/collections"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-black/55 hover:text-black mb-8"
      >
        <ArrowLeft size={14} />
        Back to Collections
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Visual Showcase Card */}
        <div className="lg:col-span-6 rounded-[36px] border border-black/8 bg-white p-10 sm:p-14 shadow-float">
          <div className="aspect-[4/5] rounded-3xl bg-[#FAFAFA] border border-black/5 flex flex-col items-center justify-center p-10 text-center">
            <span className="text-[11px] uppercase tracking-[0.25em] text-black/40 mb-6">
              {CATEGORY_LABELS[product.category] || product.category}
            </span>
            <p className="font-editorial text-4xl sm:text-5xl text-black leading-tight">
              {product.name}
            </p>
            <svg
              viewBox="0 0 220 14"
              className="w-36 h-3.5 text-black/35 mt-5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 8 Q 60 2, 110 8 T 218 6"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-black/50">
              {product.fabric}
            </p>
          </div>
        </div>

        {/* Right Specification & Add to Bag */}
        <div className="lg:col-span-6">
          <p className="text-[11px] uppercase tracking-[0.24em] text-black/45">
            {CATEGORY_LABELS[product.category] || product.category}
          </p>
          <h1 className="font-editorial mt-3 text-4xl sm:text-5xl text-black leading-tight">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-medium text-black">
            {formatPrice(product.price_cents)}
          </p>

          <p className="mt-6 text-base leading-relaxed text-black/70">
            {product.description}
          </p>

          <div className="mt-6 rounded-2xl border border-black/8 bg-[#FAFAFA] p-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-black/45">
              Atelier Note
            </p>
            <p className="mt-2 font-editorial italic text-xl text-black/85">
              &ldquo;{product.editorial_note}&rdquo;
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-y border-black/10 py-5 text-sm">
            <div>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-black/45">
                Cloth
              </span>
              <span className="mt-1 block text-black">{product.fabric}</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-black/45">
                Silhouette
              </span>
              <span className="mt-1 block text-black">{product.fit}</span>
            </div>
          </div>

          {/* Size Selection */}
          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.2em] text-black/60 mb-3">
              Select Size
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`pressable min-w-[54px] rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                      active
                        ? "bg-black text-white shadow-[0_12px_24px_-8px_rgba(0,0,0,0.45)]"
                        : "border border-black/15 bg-white text-black hover:border-black/40"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleAdd}
              className="pressable hover-lift flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-black px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium text-white shadow-editorial"
            >
              {added ? (
                <>
                  <Check size={15} /> Added to Bag
                </>
              ) : (
                `Add to Bag · ${formatPrice(product.price_cents)}`
              )}
            </button>

            <Link
              href="/bag"
              className="pressable inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-7 py-4 text-xs uppercase tracking-[0.2em] text-black"
            >
              View Bag
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
