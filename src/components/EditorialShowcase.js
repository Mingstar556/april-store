"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "@/components/ProductCard";

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_BOXES = [
  {
    number: "01",
    title: "Suits & Tuxedos",
    copy: "Floating horsehair canvas, roped shoulders, and matte barathea wool cut for evening rooms.",
    image: "/images/db-suit-model.jpg",
    href: "/collections?category=suit",
  },
  {
    number: "02",
    title: "Dress Shirts & Silk Ties",
    copy: "Crisp white poplin shirts paired with seven-fold Como grenadine silk ties.",
    image: "/images/shirt-tie-model.jpg",
    href: "/collections?category=tie",
  },
  {
    number: "03",
    title: "Goodyear-Welted Loafers",
    copy: "Hand-lasted French box calfskin with oak-bark leather soles to ground the silhouette.",
    image: "/images/loafer-model.jpg",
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
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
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
    <div ref={containerRef}>
      {/* Band 1: Dark Obsidian Editorial Section (Varied Background) */}
      <section className="w-full bg-[#0A0A0A] text-white py-24 px-4 sm:px-8 reveal-up">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.25em] text-white/50">
              The April Philosophy
            </p>
            <h2 className="font-editorial mt-4 text-4xl sm:text-5xl lg:text-6xl leading-[1.04]">
              White light. Black wool. Nothing left to distract.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-white/70 max-w-xl">
              Every April garment is built in strict monochrome. Removing color
              forces shoulder pitch, cloth weight, and hand-basted proportion to
              carry the presence of the wearer.
            </p>

            {/* Box Metrics */}
            <div className="mt-8 grid grid-cols-3 gap-3 max-w-lg">
              {[
                { label: "Canvas", value: "Horsehair" },
                { label: "Cloth", value: "Super 150s" },
                { label: "Palette", value: "White / Black" },
              ].map((box) => (
                <div
                  key={box.label}
                  className="rounded-2xl border border-white/15 bg-white/5 p-4"
                >
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-white/50">
                    {box.label}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-white">
                    {box.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <Link
                href="/atelier"
                className="pressable inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-black"
              >
                Enter the Atelier &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-3xl border border-white/15">
                <img
                  src="/images/tuxedo-model.jpg"
                  alt="April Tuxedo Tailoring"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <div className="overflow-hidden rounded-3xl border border-white/15 mt-8">
                <img
                  src="/images/shirt-tie-model.jpg"
                  alt="April Crisp White Shirt and Silk Tie"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Pure White Wardrobe Architecture Boxes */}
      <section className="w-full bg-white py-24 px-4 sm:px-8 reveal-up">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CHAPTER_BOXES.map((pillar) => (
              <Link
                key={pillar.number}
                href={pillar.href}
                className="group pressable hover-lift rounded-[28px] border border-black/10 bg-white p-5 shadow-editorial flex flex-col justify-between"
              >
                <div>
                  <div className="overflow-hidden rounded-[20px] bg-[#F4F3EF] mb-5">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.24em] text-black/40">
                    {pillar.number}
                  </span>
                  <h3 className="font-editorial mt-2 text-3xl text-black">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-black/60">
                    {pillar.copy}
                  </p>
                </div>
                <span className="mt-6 pt-4 border-t border-black/8 text-xs uppercase tracking-[0.2em] text-black">
                  View Chapter &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Soft Stone Featured Products Grid */}
      <section className="w-full bg-[#F6F5F1] py-24 px-4 sm:px-8 reveal-up">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-black/45">
                Selected Works
              </p>
              <h2 className="font-editorial mt-2 text-4xl sm:text-5xl text-black">
                Suits, Shirts, Ties &amp; Loafers
              </h2>
            </div>
            <Link
              href="/collections"
              className="pressable rounded-full border border-black/15 bg-white px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-black"
            >
              View All 8 Pieces
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
