"use client";

import { useState } from "react";
import Link from "next/link";
import { useBag } from "@/context/BagContext";
import { formatPrice } from "@/lib/catalog";

const CHECKOUT_FIELDS = [
  {
    name: "customer_name",
    label: "Full Name",
    type: "text",
    autoComplete: "name",
    placeholder: "Alexei Volkov",
  },
  {
    name: "telegram_phone",
    label: "Telegram Phone Number",
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
    placeholder: "+855 12 345 678",
  },
  {
    name: "shipping_address",
    label: "Street Address",
    type: "text",
    autoComplete: "street-address",
    placeholder: "House / Street / District",
  },
  {
    name: "city",
    label: "City",
    type: "text",
    autoComplete: "address-level2",
    placeholder: "Phnom Penh",
  },
];

export default function CheckoutPage() {
  const { items, totalCents, clearBag } = useBag();
  const [form, setForm] = useState({
    customer_name: "",
    telegram_phone: "",
    shipping_address: "",
    city: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({
            product_slug: i.slug,
            size: i.size,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || "Unable to place order.");
        setSubmitting(false);
        return;
      }
      setConfirmation(data.order);
      clearBag();
    } catch {
      setError("Network error while placing order.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-8 pt-28 sm:pt-36 pb-20">
        <div className="rounded-[32px] sm:rounded-[36px] border border-black/8 bg-white p-8 sm:p-14 shadow-float text-center">
          <p className="text-[11px] uppercase tracking-[0.25em] text-black/45">
            Order Confirmed
          </p>
          <h1 className="font-editorial mt-4 text-4xl sm:text-5xl text-black">
            {confirmation.order_number}
          </h1>
          <p className="mt-4 text-sm text-black/65 leading-relaxed">
            Thank you, {confirmation.customer_name}. Your April pieces (
            {confirmation.items_count}) totaling{" "}
            {formatPrice(confirmation.total_cents)} are now scheduled for
            preparation.
          </p>
          <Link
            href="/collections"
            className="pressable mt-8 inline-flex min-h-[46px] items-center justify-center rounded-full bg-black px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-white"
          >
            Return to Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-8 pt-24 sm:pt-32 pb-16">
      <div className="text-center sm:text-left">
        <p className="text-[11px] uppercase tracking-[0.25em] text-black/45">
          Private Checkout
        </p>
        <h1 className="font-editorial mt-2 sm:mt-3 text-4xl sm:text-5xl text-black">
          Delivery Details
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-[28px] sm:rounded-[32px] border border-black/8 bg-white p-10 sm:p-12 text-center shadow-editorial">
          <p className="font-editorial text-3xl text-black">
            Your cart is empty.
          </p>
          <p className="mt-2.5 text-sm text-black/55">
            Select a suit, tuxedo, silk tie, or loafer before checking out.
          </p>
          <Link
            href="/collections"
            className="pressable mt-7 inline-flex min-h-[46px] items-center justify-center rounded-full bg-black px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-white"
          >
            Explore Collections
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8"
        >
          <div className="lg:col-span-7 rounded-[28px] sm:rounded-[32px] border border-black/8 bg-white p-6 sm:p-10 shadow-editorial space-y-5">
            {CHECKOUT_FIELDS.map((field) => (
              <div key={field.name}>
                <label
                  htmlFor={field.name}
                  className="block text-[11px] uppercase tracking-[0.2em] text-black/55 mb-2"
                >
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  required
                  type={field.type}
                  inputMode={field.inputMode}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  value={form[field.name]}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      [field.name]: e.target.value,
                    }))
                  }
                  className="min-h-[48px] w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-base text-black placeholder:text-black/30 outline-none focus:border-black transition-colors duration-200"
                />
              </div>
            ))}

            {error && <p className="text-sm text-red-700">{error}</p>}
          </div>

          <div className="lg:col-span-5 rounded-[28px] sm:rounded-[32px] border border-black/8 bg-white p-6 sm:p-9 shadow-editorial h-fit">
            <h2 className="font-editorial text-2xl text-black">Order Summary</h2>
            <div className="mt-5 space-y-3 border-b border-black/10 pb-5 text-sm">
              {items.map((item) => (
                <div
                  key={`${item.slug}-${item.size}`}
                  className="flex justify-between gap-4"
                >
                  <span className="text-black/75">
                    {item.name} ({item.size}) &times; {item.quantity}
                  </span>
                  <span className="text-black font-medium tabular-nums shrink-0">
                    {formatPrice(item.price_cents * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-[0.2em] text-black/50">
                Total
              </span>
              <span className="font-editorial text-3xl text-black tabular-nums">
                {formatPrice(totalCents)}
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting || items.length === 0}
              className="pressable hover-lift mt-7 flex min-h-[48px] w-full items-center justify-center rounded-full bg-black py-4 text-xs uppercase tracking-[0.2em] font-medium text-white disabled:opacity-40"
            >
              {submitting ? "Confirming..." : "Confirm Order"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
