"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { CATEGORY_LABELS, formatPrice } from "@/lib/catalog";
import { useBag } from "@/context/BagContext";

export default function ProductCard({ product }) {
  const { addItem } = useBag();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, [product.image]);

  const handleOrder = () => {
    addItem(product, product.sizes[0] || "One Size");
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div className="group min-w-0 flex flex-col justify-between rounded-2xl sm:rounded-[28px] border border-black/10 bg-white p-2.5 sm:p-5 shadow-editorial hover-lift transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-black/20">
      <div>
        <Link
          href={`/product/${product.slug}`}
          className="block relative aspect-[3/4] w-full overflow-hidden rounded-xl sm:rounded-[20px] bg-[#F4F3EF] border border-black/5"
        >
          {!imgLoaded && (
            <div className="absolute inset-0 skeleton" aria-hidden="true" />
          )}
          <img
            ref={imgRef}
            src={product.image}
            alt={product.name}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgLoaded(true)}
            className={`h-full w-full object-cover object-top transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.03] ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
          <span className="hidden sm:inline-block absolute top-3.5 left-3.5 glass-surface rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-black">
            {CATEGORY_LABELS[product.category] || product.category}
          </span>
        </Link>

        <div className="mt-2.5 sm:mt-5 px-0.5 sm:px-1">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-3">
            <Link
              href={`/product/${product.slug}`}
              className="font-editorial text-[15px] sm:text-xl lg:text-2xl leading-snug text-black hover:underline line-clamp-1"
            >
              {product.name}
            </Link>
            <span className="text-xs sm:text-sm font-semibold text-black shrink-0 tabular-nums">
              {formatPrice(product.price_cents)}
            </span>
          </div>
          <p className="hidden sm:block mt-1.5 text-sm leading-relaxed text-black/60 line-clamp-2">
            {product.subtitle}
          </p>
        </div>
      </div>

      {/* Structured Box Footer */}
      <div className="mt-2.5 sm:mt-5 pt-2 sm:pt-4 border-t border-black/8 flex items-center justify-center sm:justify-between gap-2 px-0.5 sm:px-1">
        <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em] text-black/45">
          {product.fit}
        </span>
        <button
          type="button"
          onClick={handleOrder}
          className="pressable inline-flex min-h-[38px] sm:min-h-[36px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-full bg-black px-3 sm:px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-white hover:bg-black/85"
        >
          {justAdded ? (
            <>
              <Check size={12} strokeWidth={2.2} />
              <span>Added</span>
            </>
          ) : (
            "Order"
          )}
        </button>
      </div>
    </div>
  );
}
