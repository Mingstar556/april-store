"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "@/components/ProductCard";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    number: "01",
    title: "Suits & Tuxedos",
    copy: "Floating horsehair canvas, roped shoulders, and matte barathea wool cut for candlelight and flash.",
    href: "/collections?category=tuxedo",
  },
  {
    number: "02",
    title: "Business Tailoring",
    copy: "High-twist 280g travel worsted that sheds creases between boarding and the boardroom.",
    href: "/collections?category=business-suit",
  },
  {
    number: "03",
    title: "Silk Ties & Loafers",
    copy: "Seven-fold Como grenadine silk and Goodyear-welted French box calfskin to ground the line.",
    href: "/collections?category=loafer",
  },
];

export default function EditorialShowcase({ featuredProducts }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal-up").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="space-y-32 px-4 sm:px-8 pt-16">
      {/* Editorial Story Section */}
      <section className="mx-auto max-w-6xl reveal-up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center rounded-[36px] border border-black/8 bg-white p-8 sm:p-14 shadow-float">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.25em] text-black/45">
              The April Philosophy
            </p>
            <h2 className="font-editorial mt-4 text-4xl sm:text-5xl lg:text-6xl leading-[1.04] text-black">
              White light. Black wool. Nothing left to distract.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-black/65 max-w-xl">
              Every April garment begins in monochrome. Removing color forces
              proportion, shoulder pitch, and cloth weight to carry the entire
              presence of the wearer.
            </p>
            <div className="mt-8">
              <Link
                href="/atelier"
                className="pressable inline-flex items-center gap-3 rounded-full border border-black/15 px-6 py-3 text-xs uppercase tracking-[0.2em] text-black hover:bg-black hover:text-white transition-colors"
              >
                Enter the Atelier &rarr;
              </Link>
            </div>
          </div>

          {/* Hand-drawn tailor pattern chalk illustration */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-sm rounded-3xl bg-[#0A0A0A] p-8 text-white shadow-float">
              <svg viewBox="0 0 260 220" className="w-full h-auto" fill="none">
                <path
                  d="M65 30 L130 18 L195 30 L215 62 L202 185 L58 185 L45 62 Z"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  strokeDasharray="5 5"
                />
                <path
                  d="M95 24 L130 105 L165 24"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                />
                <path
                  d="M130 105 L130 185"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                  opacity="0.6"
                />
                <circle cx="130" cy="126" r="3" fill="#FFFFFF" />
                <circle cx="130" cy="152" r="3" fill="#FFFFFF" />
                <path
                  d="M36 96 C 90 90, 170 104, 224 94"
                  stroke="#FFFFFF"
                  strokeWidth="0.9"
                  strokeDasharray="2 4"
                  opacity="0.5"
                />
              </svg>
              <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/60">
                <span>Chalk Pattern No. 04</span>
                <span>Floating Canvas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars Showcase */}
      <section className="mx-auto max-w-6xl reveal-up">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-black/45">
              Wardrobe Architecture
            </p>
            <h2 className="font-editorial mt-2 text-4xl sm:text-5xl text-black">
              Built in three chapters.
            </h2>
          </div>
          <Link
            href="/collections"
            className="text-xs uppercase tracking-[0.2em] text-black/70 hover:text-black"
          >
            Explore Full Catalog &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PILLARS.map((pillar) => (
            <Link
              key={pillar.number}
              href={pillar.href}
              className="pressable hover-lift rounded-[28px] border border-black/8 bg-white p-8 shadow-editorial flex flex-col justify-between min-h-[260px]"
            >
              <div>
                <span className="text-[11px] uppercase tracking-[0.24em] text-black/40">
                  {pillar.number}
                </span>
                <h3 className="font-editorial mt-4 text-3xl text-black">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-black/60">
                  {pillar.copy}
                </p>
              </div>
              <span className="mt-8 text-xs uppercase tracking-[0.2em] text-black">
                View Chapter &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Curated Featured Pieces */}
      <section className="mx-auto max-w-6xl reveal-up">
        <div className="mb-10">
          <p className="text-[11px] uppercase tracking-[0.25em] text-black/45">
            Selected Works
          </p>
          <h2 className="font-editorial mt-2 text-4xl sm:text-5xl text-black">
            Signature Tailoring &amp; Footwear
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.slice(0, 3).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
