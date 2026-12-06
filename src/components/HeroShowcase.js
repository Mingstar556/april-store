"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, MoveHorizontal } from "lucide-react";
import { FALLBACK_PRODUCTS, formatPrice } from "@/lib/catalog";
import { useBag } from "@/context/BagContext";

const HERO_SUITS = FALLBACK_PRODUCTS.filter((p) =>
  [
    "nocturne-peak-tuxedo",
    "atelier-double-breasted-suit",
    "monolith-business-suit",
    "ivoire-dinner-jacket-suit",
  ].includes(p.slug)
);

export default function HeroShowcase() {
  const { addItem } = useBag();
  const [activeIndex, setActiveIndex] = useState(0);
  const photoRef = useRef(null);
  const infoRef = useRef(null);
  const swipeRef = useRef({ startX: 0, dragging: false });

  const activeSuit = HERO_SUITS[activeIndex];

  const stepSuit = (dir) => {
    setActiveIndex(
      (prev) => (prev + dir + HERO_SUITS.length) % HERO_SUITS.length
    );
  };

  useEffect(() => {
    if (photoRef.current) {
      gsap.fromTo(
        photoRef.current,
        { opacity: 0.4, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }
      );
    }
    if (infoRef.current) {
      gsap.fromTo(
        infoRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
      );
    }
  }, [activeIndex]);

  const onPointerDown = (e) => {
    swipeRef.current = { startX: e.clientX, dragging: true };
  };

  const onPointerUp = (e) => {
    if (!swipeRef.current.dragging) return;
    swipeRef.current.dragging = false;
    const dx = e.clientX - swipeRef.current.startX;
    if (Math.abs(dx) > 56) {
      stepSuit(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section className="relative min-h-[100svh] w-full bg-[#F6F5F1] pt-28 pb-16 px-4 sm:px-8 flex items-center">
      <div className="mx-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Suit Information & Short Description */}
        <div ref={infoRef} className="lg:col-span-6 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-black/12 bg-white px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-black/70 shadow-sm">
            <span>0{activeIndex + 1} / 0{HERO_SUITS.length}</span>
            <span className="h-1 w-1 rounded-full bg-black/35" />
            <span>{activeSuit.fit}</span>
          </div>

          <h1 className="font-editorial mt-5 text-5xl sm:text-6xl lg:text-[68px] font-normal tracking-[-0.025em] leading-[0.98] text-black">
            {activeSuit.name}
          </h1>

          {/* Hand-drawn underline accent */}
          <svg
            viewBox="0 0 260 14"
            className="w-44 h-3.5 text-black/40 mt-3"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 9 Q 75 2, 155 8 T 256 6"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>

          <p className="mt-5 text-base leading-relaxed text-black/70 max-w-lg">
            {activeSuit.description}
          </p>

          {/* Structured Box Specs */}
          <div className="mt-7 grid grid-cols-2 gap-3.5 max-w-lg">
            <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-[0_14px_32px_-18px_rgba(0,0,0,0.12)]">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-black/45">
                Cloth
              </span>
              <span className="mt-1 block text-xs sm:text-sm font-medium text-black">
                {activeSuit.fabric}
              </span>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-[0_14px_32px_-18px_rgba(0,0,0,0.12)]">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-black/45">
                Atelier Note
              </span>
              <span className="mt-1 block text-xs sm:text-sm font-medium text-black">
                {activeSuit.subtitle}
              </span>
            </div>
          </div>

          {/* Left / Right Suit Switcher */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepSuit(-1)}
                aria-label="Previous suit"
                className="pressable flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-black shadow-sm"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => stepSuit(1)}
                aria-label="Next suit"
                className="pressable flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-black shadow-sm"
              >
                <ArrowRight size={16} />
              </button>
            </div>

            <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-black/45">
              <MoveHorizontal size={14} />
              Swipe photo or click arrows
            </span>

            <Link
              href={`/product/${activeSuit.slug}`}
              className="ml-auto text-xs uppercase tracking-[0.2em] text-black underline underline-offset-4 hover:opacity-70"
            >
              Full Details
            </Link>
          </div>
        </div>

        {/* Right: Real 2D AI Model Photo + Price + Order Button */}
        <div className="lg:col-span-6 order-1 lg:order-2">
          <div
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            style={{ touchAction: "pan-y" }}
            className="relative mx-auto max-w-md lg:max-w-none rounded-[32px] border border-black/10 bg-white p-3.5 shadow-float select-none"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[24px] bg-[#ECEAE4]">
              <img
                ref={photoRef}
                src={activeSuit.image}
                alt={activeSuit.name}
                className="h-full w-full object-cover object-top"
                draggable={false}
              />

              {/* Glassmorphic Price + Order Bar */}
              <div className="absolute inset-x-4 bottom-4 glass-surface rounded-2xl p-4 flex items-center justify-between gap-4 shadow-editorial">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-black/55">
                    Price
                  </span>
                  <span className="font-editorial text-3xl font-medium text-black leading-none">
                    {formatPrice(activeSuit.price_cents)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addItem(activeSuit, activeSuit.sizes[1] || activeSuit.sizes[0])
                  }
                  className="pressable hover-lift rounded-full bg-black px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-white shadow-[0_14px_30px_-10px_rgba(0,0,0,0.5)]"
                >
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
