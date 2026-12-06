"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Minus, Plus, ShoppingCart, X } from "lucide-react";
import { useBag } from "@/context/BagContext";
import { formatPrice } from "@/lib/catalog";

export default function CartDrawer() {
  const { items, count, totalCents, isOpen, closeCart, updateQuantity } =
    useBag();
  const backdropRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (backdropRef.current && panelRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: "power2.out" }
      );
      gsap.fromTo(
        panelRef.current,
        { x: "100%" },
        { x: "0%", duration: 0.42, ease: "power3.out" }
      );
    }

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={closeCart}
        className="fixed inset-0 bg-black/35 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Slide-in Cart Panel */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-label="Shopping Cart"
        className="relative z-10 flex w-full max-w-md flex-col bg-white shadow-float border-l border-black/10"
        style={{
          height: "100dvh",
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingCart size={17} strokeWidth={1.75} />
            <h2 className="font-editorial text-2xl text-black">
              Cart ({count})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="pressable flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-black"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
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
                className="pressable mt-6 rounded-full bg-black px-7 py-3 text-xs uppercase tracking-[0.2em] text-white"
              >
                Explore Collections
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div
                  key={`${item.slug}-${item.size}`}
                  className="flex gap-4 rounded-2xl border border-black/10 bg-[#FAFAFA] p-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-20 rounded-xl object-cover object-top border border-black/5 bg-white shrink-0"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="font-editorial text-xl text-black leading-snug hover:underline"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-black/50">
                        Size {item.size}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-black/15 bg-white px-1.5 py-0.5">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(item.slug, item.size, -1)
                          }
                          className="pressable p-1.5 text-black"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-6 text-center text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(item.slug, item.size, 1)
                          }
                          className="pressable p-1.5 text-black"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <span className="text-sm font-medium text-black">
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
          <div className="border-t border-black/10 bg-white px-6 py-5">
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-xs uppercase tracking-[0.2em] text-black/50">
                Subtotal
              </span>
              <span className="font-editorial text-3xl text-black">
                {formatPrice(totalCents)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="pressable hover-lift flex w-full items-center justify-center rounded-full bg-black py-4 text-xs uppercase tracking-[0.2em] font-medium text-white shadow-editorial"
            >
              Proceed to Checkout &rarr;
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
