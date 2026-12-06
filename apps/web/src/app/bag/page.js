"use client";

import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { useBag } from "@/context/BagContext";
import { formatPrice } from "@/lib/catalog";

export default function BagPage() {
  const { items, totalCents, updateQuantity } = useBag();

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-8 pt-32 pb-16">
      <p className="text-[11px] uppercase tracking-[0.25em] text-black/45">
        Client Selection
      </p>
      <h1 className="font-editorial mt-3 text-5xl text-black">Your Bag</h1>

      {items.length === 0 ? (
        <div className="mt-12 rounded-[32px] border border-black/8 bg-white p-12 text-center shadow-editorial">
          <p className="font-editorial text-3xl text-black">
            Your bag is currently empty.
          </p>
          <p className="mt-3 text-sm text-black/55">
            Explore suits, midnight tuxedos, Como silk ties, and loafers.
          </p>
          <Link
            href="/collections"
            className="pressable mt-8 inline-flex rounded-full bg-black px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-white"
          >
            Browse Collections
          </Link>
        </div>
      ) : (
        <div className="mt-10 space-y-6">
          <div className="rounded-[32px] border border-black/8 bg-white p-6 sm:p-10 shadow-editorial divide-y divide-black/8">
            {items.map((item) => (
              <div
                key={`${item.slug}-${item.size}`}
                className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <Link
                    href={`/product/${item.slug}`}
                    className="font-editorial text-2xl text-black hover:underline"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-black/50">
                    Size {item.size} · {formatPrice(item.price_cents)} each
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6">
                  <div className="inline-flex items-center rounded-full border border-black/15 px-2 py-1">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(item.slug, item.size, -1)}
                      className="pressable p-2 text-black"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(item.slug, item.size, 1)}
                      className="pressable p-2 text-black"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <p className="text-base font-medium text-black min-w-[84px] text-right">
                    {formatPrice(item.price_cents * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[28px] border border-black/8 bg-white p-8 shadow-editorial flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-black/45">
                Estimated Total
              </span>
              <p className="font-editorial mt-1 text-4xl text-black">
                {formatPrice(totalCents)}
              </p>
            </div>
            <Link
              href="/checkout"
              className="pressable hover-lift inline-flex items-center justify-center rounded-full bg-black px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium text-white shadow-editorial"
            >
              Proceed to Checkout &rarr;
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
