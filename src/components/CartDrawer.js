"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { useBag } from "@/context/BagContext";
import { formatPrice } from "@/lib/catalog";

export default function CartDrawer() {
  const {
    items,
    count,
    totalCents,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearBag,
  } = useBag();
  const [rendered, setRendered] = useState(isOpen);
  const backdropRef = useRef(null);
  const panelRef = useRef(null);

  if (isOpen && !rendered) {
    setRendered(true);
  }

  useEffect(() => {
    if (!rendered) return;
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    if (!backdrop || !panel) return;

    gsap.killTweensOf([backdrop, panel]);

    if (isOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      gsap.fromTo(
        backdrop,
        { opacity: 0 },
        { opacity: 1, duration: 0.24, ease: "power2.out" }
      );
      gsap.fromTo(
        panel,
        { x: "100%" },
        { x: "0%", duration: 0.36, ease: "power3.out" }
      );

      const onKeyDown = (e) => {
        if (e.key === "Escape") closeCart();
      };
      window.addEventListener("keydown", onKeyDown);

      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener("keydown", onKeyDown);
      };
    }

    // Slide back to the right when closing
    gsap.to(backdrop, {
      opacity: 0,
      duration: 0.24,
      ease: "power2.inOut",
    });
    gsap.to(panel, {
      x: "100%",
      duration: 0.32,
      ease: "power3.in",
      onComplete: () => setRendered(false),
    });
  }, [isOpen, rendered, closeCart]);

  if (!rendered) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={closeCart}
        className="fixed inset-0 bg-black/35 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Slide-in / Slide-out Cart Panel */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
        className="relative z-10 flex w-full max-w-md flex-col bg-white shadow-float border-l border-black/10 will-change-transform"
        style={{
          height: "100dvh",
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <div className="flex items-center justify-between border-b border-black/10 px-5 sm:px-6 py-4 sm:py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingCart size={17} strokeWidth={1.75} />
            <h2 className="font-editorial text-2xl text-black">
              Cart ({count})
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearBag}
                className="pressable rounded-full border border-black/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-black/60 hover:border-black/30 hover:text-black"
              >
                Clear all
              </button>
            )}
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close cart"
              className="pressable flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-black hover:bg-black hover:text-white"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 sm:py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <p className="font-editorial text-3xl text-black">
                Your cart is empty.
              </p>
              <p className="mt-2 text-sm text-black/55 max-w-xs">
                Select a suit, tuxedo, silk tie, or loafer to begin your order.
              </p>
              <Link
                href="/collections"
                onClick={closeCart}
                className="pressable mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-black px-7 py-3 text-xs uppercase tracking-[0.2em] text-white"
              >
                Explore Collections
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.slug}-${item.size}`}
                  className="flex gap-4 rounded-2xl border border-black/10 bg-[#FAFAFA] p-3.5 sm:p-4 transition-colors duration-200 hover:border-black/20"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-20 rounded-xl object-cover object-top border border-black/5 bg-white shrink-0"
                  />
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="font-editorial text-lg sm:text-xl text-black leading-snug hover:underline line-clamp-1"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-black/50">
                          Size {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.slug, item.size)}
                        aria-label={`Remove ${item.name}`}
                        className="pressable flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-black/40 hover:bg-black/5 hover:text-black"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-black/15 bg-white px-1 py-0.5">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(item.slug, item.size, -1)
                          }
                          className="pressable flex h-8 w-8 items-center justify-center rounded-full text-black hover:bg-black/5"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-6 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(item.slug, item.size, 1)
                          }
                          className="pressable flex h-8 w-8 items-center justify-center rounded-full text-black hover:bg-black/5"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <span className="text-sm font-medium text-black tabular-nums">
                        {formatPrice(item.price_cents * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-black/10 bg-white px-5 sm:px-6 py-4 sm:py-5">
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-xs uppercase tracking-[0.2em] text-black/50">
                Subtotal
              </span>
              <span className="font-editorial text-3xl text-black tabular-nums">
                {formatPrice(totalCents)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="pressable hover-lift flex min-h-[48px] w-full items-center justify-center rounded-full bg-black py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-white shadow-editorial"
            >
              Proceed to Checkout &rarr;
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
