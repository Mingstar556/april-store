import Link from "next/link";
import { CATEGORY_LABELS, formatPrice } from "@/lib/catalog";

function GarmentSketch({ category }) {
  if (category === "tie") {
    return (
      <svg viewBox="0 0 120 140" className="h-32 w-28 text-black/80" fill="none">
        <path
          d="M48 16 L72 16 L67 34 L53 34 Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M53 34 L45 108 L60 126 L75 108 L67 34"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M54 54 L66 64 M51 74 L69 86"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.45"
        />
      </svg>
    );
  }
  if (category === "loafer") {
    return (
      <svg viewBox="0 0 160 110" className="h-28 w-36 text-black/80" fill="none">
        <path
          d="M20 76 C20 56, 36 42, 54 42 L74 52 C92 58, 120 56, 138 66 C146 70, 146 82, 134 84 L22 84 Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M22 84 L138 84 L138 90 L22 90 Z" fill="currentColor" opacity="0.12" />
        <path
          d="M56 54 C68 50, 82 54, 92 60"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 140 150" className="h-32 w-32 text-black/80" fill="none">
      <path
        d="M42 22 L20 42 L14 106 L32 108 L38 56 L38 130 L102 130 L102 56 L108 108 L126 106 L120 42 L98 22 L82 28 L70 58 L58 28 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M58 28 L70 68 L82 28"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M70 68 L70 128"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.45"
      />
    </svg>
  );
}

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group pressable hover-lift flex flex-col justify-between rounded-[28px] border border-black/8 bg-white p-7 shadow-editorial"
    >
      <div>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-black/45">
          <span>{CATEGORY_LABELS[product.category] || product.category}</span>
          <span>{formatPrice(product.price_cents)}</span>
        </div>

        <div className="my-8 flex items-center justify-center rounded-2xl bg-[#FAFAFA] py-8 border border-black/5 transition-colors duration-300 group-hover:bg-black/[0.03]">
          <GarmentSketch category={product.category} />
        </div>

        <h3 className="font-editorial text-2xl sm:text-[26px] leading-snug text-black">
          {product.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-black/60">
          {product.subtitle}
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-black/8 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-black/75">
        <span>{product.fit}</span>
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          View &rarr;
        </span>
      </div>
    </Link>
  );
}
