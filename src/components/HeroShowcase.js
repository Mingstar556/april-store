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
  const directionRef = useRef(1);
  const modelWrapRef = useRef(null);
  const infoRef = useRef(null);
  const swipeRef = useRef({ startX: 0, dragging: false });

  const activeSuit = HERO_SUITS[activeIndex];

  const selectSuit = (nextIndex, dir) => {
    directionRef.current = dir;
    setActiveIndex(nextIndex);
  };

  const stepSuit = (dir) => {
    const next = (activeIndex + dir + HERO_SUITS.length) % HERO_SUITS.length;
    selectSuit(next, dir);
  };

  useEffect(() => {
    const dir = directionRef.current;
    if (modelWrapRef.current) {
      gsap.fromTo(
        modelWrapRef.current,
        { x: dir * 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.85, ease: "power2.out" }
      );
    }
    if (infoRef.current) {
      gsap.fromTo(
        infoRef.current,
        { x: dir * 16, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.75, ease: "power2.out" }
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
    if (Math.abs(dx) > 48) {
      // Swiping left (dx < 0) advances forward (dir = 1); swiping right goes back (dir = -1)
      stepSuit(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section className="relative min-h-[100svh] w-full bg-[#EFECE6] pt-18 pb-6 lg:pt-28 lg:pb-16 px-4 sm:px-8 flex items-center overflow-hidden">
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-10 items-center">
        {/* LEFT: Short Description about the Suit */}
        <div ref={infoRef} className="lg:col-span-4 order-2 lg:order-1">
          <div className="inline-flex items-center gap-1.5 text-[9px] sm:text-[11px] uppercase tracking-[0.22em] text-black/55">
            <span>
              0{activeIndex + 1} / 0{HERO_SUITS.length}
            </span>
            <span>&middot;</span>
            <span>{activeSuit.fit}</span>
          </div>

          <h1 className="font-editorial mt-1 lg:mt-3 text-2xl sm:text-4xl lg:text-[52px] font-normal tracking-[-0.025em] leading-[1.02] text-black">
            {activeSuit.name}
          </h1>

          {/* Hand-drawn underline accent */}
          <svg
            viewBox="0 0 240 12"
            className="hidden sm:block w-36 h-3 text-black/35 mt-3"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 8 Q 70 2, 145 7 T 236 5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>

          <p className="mt-1.5 lg:mt-4 text-[11px] sm:text-sm lg:text-base leading-relaxed text-black/70 max-w-sm line-clamp-2 lg:line-clamp-none">
            {activeSuit.description}
          </p>

          <p className="hidden lg:block mt-4 text-xs uppercase tracking-[0.18em] text-black/50">
            Cloth: {activeSuit.fabric}
          </p>

          {/* Swipe Hint */}
          <div className="hidden lg:flex mt-7 items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-black/45">
            <MoveHorizontal size={14} />
            <span>Swipe model or use side arrows</span>
          </div>
        </div>

        {/* MIDDLE: Larger Borderless Model with Spaced Left/Right Arrows */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center">
          <div className="relative flex items-center justify-center gap-2 sm:gap-5 w-full">
            <button
              type="button"
              onClick={() => stepSuit(-1)}
              aria-label="Previous suit"
              className="pressable z-10 flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-black/12 bg-[#FAF9F6] text-black/80 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.2)] hover:bg-black hover:text-white transition-colors duration-300"
            >
              <ArrowLeft size={14} strokeWidth={1.5} />
            </button>

            <div
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              style={{ touchAction: "pan-y" }}
              className="relative w-full max-w-[180px] sm:max-w-[320px] lg:max-w-[450px] cursor-grab active:cursor-grabbing select-none"
            >
              {/* Large soft shadow backdrop behind the character */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 lg:-inset-7 rounded-full bg-[radial-gradient(circle_at_50%_48%,rgba(10,10,10,0.38)_0%,rgba(10,10,10,0.14)_48%,transparent_76%)] blur-2xl"
              />

              <div
                ref={modelWrapRef}
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px] lg:rounded-[28px] shadow-[0_36px_70px_-20px_rgba(0,0,0,0.42)]"
              >
                <img
                  src={activeSuit.image}
                  alt={activeSuit.name}
                  className="h-full w-full object-cover object-top"
                  draggable={false}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => stepSuit(1)}
              aria-label="Next suit"
              className="pressable z-10 flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-black/12 bg-[#FAF9F6] text-black/80 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.2)] hover:bg-black hover:text-white transition-colors duration-300"
            >
              <ArrowRight size={14} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* RIGHT: 4 Small Square Preview Boxes + Price + Buy Button */}
        <div className="lg:col-span-3 order-3 flex flex-col justify-center lg:pl-2">
          <p className="hidden lg:block text-[11px] uppercase tracking-[0.22em] text-black/45 mb-3">
            Next Silhouettes
          </p>

          {/* 4 Small Square Boxes */}
          <div className="grid grid-cols-4 lg:grid-cols-2 gap-2 lg:gap-3 w-full lg:max-w-[260px]">
            {HERO_SUITS.map((suit, idx) => {
              const isCurrent = idx === activeIndex;
              const dir = idx >= activeIndex ? 1 : -1;
              return (
                <button
                  key={suit.slug}
                  type="button"
                  onClick={() => selectSuit(idx, dir)}
                  aria-label={`View ${suit.name}`}
                  className={`pressable group relative aspect-square overflow-hidden rounded-xl lg:rounded-2xl border transition-all ${
                    isCurrent
                      ? "border-black ring-2 ring-black/80 shadow-editorial"
                      : "border-black/10 opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={suit.image}
                    alt={suit.name}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              );
            })}
          </div>

          {/* Price + Buy Button below the 4 boxes */}
          <div className="mt-3.5 lg:mt-7 w-full lg:max-w-[260px] border-t border-black/10 pt-3 lg:pt-5">
            <div className="flex items-baseline justify-between mb-2.5 lg:mb-4">
              <span className="text-[10px] lg:text-[11px] uppercase tracking-[0.2em] text-black/50">
                Price
              </span>
              <span className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-medium text-black leading-none">
                {formatPrice(activeSuit.price_cents)}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                addItem(activeSuit, activeSuit.sizes[1] || activeSuit.sizes[0])
              }
              className="pressable hover-lift w-full rounded-full bg-black py-2.5 sm:py-3.5 lg:py-4 text-[10px] sm:text-xs uppercase tracking-[0.22em] font-medium text-white shadow-[0_20px_40px_-14px_rgba(0,0,0,0.5)]"
            >
              Buy
            </button>

            <Link
              href={`/product/${activeSuit.slug}`}
              className="mt-2 lg:mt-3 block text-center text-[10px] lg:text-[11px] uppercase tracking-[0.18em] text-black/55 hover:text-black"
            >
              View Sizing &amp; Details &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
