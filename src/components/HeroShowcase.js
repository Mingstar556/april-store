"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, Check, MoveHorizontal } from "lucide-react";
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
  const [imgLoaded, setImgLoaded] = useState(true);
  const [bought, setBought] = useState(false);
  const directionRef = useRef(1);
  const modelWrapRef = useRef(null);
  const infoRef = useRef(null);
  const swipeRef = useRef({ startX: 0, dragging: false });

  const activeSuit = HERO_SUITS[activeIndex];

  const selectSuit = (nextIndex, dir) => {
    if (nextIndex === activeIndex) return;
    directionRef.current = dir;
    setImgLoaded(false);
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
        { x: dir * 32, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
      );
    }
    if (infoRef.current) {
      gsap.fromTo(
        infoRef.current,
        { x: dir * 14, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" }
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
      stepSuit(dx < 0 ? 1 : -1);
    }
  };

  const handleBuy = () => {
    addItem(activeSuit, activeSuit.sizes[1] || activeSuit.sizes[0]);
    setBought(true);
    setTimeout(() => setBought(false), 1200);
  };

  return (
    <section className="relative min-h-[100svh] w-full bg-[#EFECE6] pt-20 pb-8 lg:pt-28 lg:pb-16 px-4 sm:px-8 flex items-center justify-center overflow-hidden">
      {/* 3-Photo Matching Editorial Background Collage + 50% Transparency Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <div className="mx-auto h-full w-full max-w-7xl grid grid-cols-3 gap-2.5 sm:gap-5 px-3 sm:px-8 py-6 items-center opacity-80">
          <div className="h-[72%] sm:h-[80%] overflow-hidden rounded-t-full rounded-b-[28px] translate-y-4">
            <img
              src="/images/db-suit-model.jpg"
              alt=""
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="h-[82%] sm:h-[88%] overflow-hidden rounded-t-full rounded-b-[28px] -translate-y-3">
            <img
              src="/images/shirt-tie-model.jpg"
              alt=""
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="h-[72%] sm:h-[80%] overflow-hidden rounded-t-full rounded-b-[28px] translate-y-4">
            <img
              src="/images/loafer-model.jpg"
              alt=""
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-[#EFECE6]/50 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-center">
        {/* LEFT: Short Description about the Suit (centered on mobile) */}
        <div
          ref={infoRef}
          className="lg:col-span-4 order-2 lg:order-1 flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-black/55">
            <span className="tabular-nums">
              0{activeIndex + 1} / 0{HERO_SUITS.length}
            </span>
            <span>&middot;</span>
            <span>{activeSuit.fit}</span>
          </div>

          <h1 className="font-editorial mt-1.5 lg:mt-3 text-3xl sm:text-4xl lg:text-[52px] font-normal tracking-[-0.025em] leading-[1.04] text-black">
            {activeSuit.name}
          </h1>

          {/* Hand-drawn underline accent */}
          <svg
            viewBox="0 0 240 12"
            className="w-28 sm:w-36 h-3 text-black/35 mt-2 lg:mt-3"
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

          <p className="mt-2 lg:mt-4 text-xs sm:text-sm lg:text-base leading-relaxed text-black/70 max-w-sm line-clamp-2 lg:line-clamp-none">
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

        {/* MIDDLE: Borderless Model with Spaced Left/Right Arrows */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center">
          <div className="relative flex items-center justify-center gap-2.5 sm:gap-5 w-full">
            <button
              type="button"
              onClick={() => stepSuit(-1)}
              aria-label="Previous suit"
              className="pressable z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-black/12 bg-[#FAF9F6] text-black/80 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.2)] hover:bg-black hover:text-white"
            >
              <ArrowLeft size={15} strokeWidth={1.5} />
            </button>

            <div
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              style={{ touchAction: "pan-y" }}
              className="relative w-full max-w-[210px] sm:max-w-[310px] lg:max-w-[440px] cursor-grab active:cursor-grabbing select-none"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 lg:-inset-7 rounded-full bg-[radial-gradient(circle_at_50%_48%,rgba(10,10,10,0.34)_0%,rgba(10,10,10,0.12)_48%,transparent_76%)] blur-2xl"
              />

              <div
                ref={modelWrapRef}
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] lg:rounded-[28px] bg-[#E5E1D8] shadow-[0_36px_70px_-20px_rgba(0,0,0,0.42)]"
              >
                {!imgLoaded && (
                  <div className="absolute inset-0 skeleton" aria-hidden="true" />
                )}
                <img
                  src={activeSuit.image}
                  alt={activeSuit.name}
                  onLoad={() => setImgLoaded(true)}
                  onError={() => setImgLoaded(true)}
                  className={`h-full w-full object-cover object-top transition-opacity duration-300 ${
                    imgLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  draggable={false}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => stepSuit(1)}
              aria-label="Next suit"
              className="pressable z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-black/12 bg-[#FAF9F6] text-black/80 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.2)] hover:bg-black hover:text-white"
            >
              <ArrowRight size={15} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* RIGHT: 4 Small Square Preview Boxes + Centered Price & Buy Button */}
        <div className="lg:col-span-3 order-3 flex flex-col items-center justify-center text-center lg:pl-2">
          <p className="hidden lg:block text-[11px] uppercase tracking-[0.22em] text-black/45 mb-3">
            Next Silhouettes
          </p>

          {/* 4 Small Square Boxes */}
          <div className="grid grid-cols-4 lg:grid-cols-2 gap-2.5 lg:gap-3 w-full max-w-[260px] mx-auto">
            {HERO_SUITS.map((suit, idx) => {
              const isCurrent = idx === activeIndex;
              const dir = idx >= activeIndex ? 1 : -1;
              return (
                <button
                  key={suit.slug}
                  type="button"
                  onClick={() => selectSuit(idx, dir)}
                  aria-label={`View ${suit.name}`}
                  className={`pressable group relative aspect-square overflow-hidden rounded-xl lg:rounded-2xl border transition-all duration-200 ${
                    isCurrent
                      ? "border-black ring-2 ring-black/80 shadow-editorial scale-[1.02]"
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

          {/* Price + Centered Buy Button */}
          <div className="mt-4 lg:mt-7 w-full max-w-[260px] mx-auto border-t border-black/10 pt-3.5 lg:pt-5 flex flex-col items-center">
            <div className="flex w-full items-baseline justify-between mb-3 lg:mb-4">
              <span className="text-[11px] uppercase tracking-[0.2em] text-black/50">
                Price
              </span>
              <span className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-medium text-black leading-none tabular-nums">
                {formatPrice(activeSuit.price_cents)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleBuy}
              className="pressable hover-lift inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-black py-3 sm:py-3.5 lg:py-4 text-xs uppercase tracking-[0.22em] font-medium text-white shadow-[0_20px_40px_-14px_rgba(0,0,0,0.45)] hover:bg-black/90"
            >
              {bought ? (
                <>
                  <Check size={14} strokeWidth={2.2} />
                  <span>Added to Cart</span>
                </>
              ) : (
                "Buy"
              )}
            </button>

            <Link
              href={`/product/${activeSuit.slug}`}
              className="pressable mt-2.5 lg:mt-3 inline-flex items-center justify-center py-1 text-[11px] uppercase tracking-[0.18em] text-black/55 hover:text-black"
            >
              View Sizing &amp; Details &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
