"use client";

import { useState } from "react";
import Link from "next/link";
import { Banknote, Landmark, Lock } from "lucide-react";
import { useBag } from "@/context/BagContext";
import { formatPrice } from "@/lib/catalog";

const CAMBODIA_PROVINCES = [
  "Phnom Penh",
  "Banteay Meanchey",
  "Battambang",
  "Kampong Cham",
  "Kampong Chhnang",
  "Kampong Speu",
  "Kampong Thom",
  "Kampot",
  "Kandal",
  "Kep",
  "Koh Kong",
  "Kratie",
  "Mondulkiri",
  "Oddar Meanchey",
  "Pailin",
  "Preah Sihanouk",
  "Preah Vihear",
  "Prey Veng",
  "Pursat",
  "Ratanakiri",
  "Siem Reap",
  "Stung Treng",
  "Svay Rieng",
  "Takeo",
  "Tboung Khmum",
];

const CONTACT_FIELDS = [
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
];

export default function CheckoutPage() {
  const { items, totalCents, clearBag } = useBag();
  const [form, setForm] = useState({
    customer_name: "",
    telegram_phone: "",
    shipping_address: "",
    city: "Phnom Penh",
    payment_method: "COD",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const isPhnomPenh = form.city === "Phnom Penh";

  const handleProvinceChange = (nextCity) => {
    setForm((prev) => ({
      ...prev,
      city: nextCity,
      payment_method: nextCity === "Phnom Penh" ? prev.payment_method : "ABA",
    }));
  };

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
          payment_method: isPhnomPenh ? form.payment_method : "ABA",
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
            {formatPrice(confirmation.total_cents)} ({confirmation.payment_method || "COD"}) are now scheduled for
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
          Delivery &amp; Payment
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
          <div className="lg:col-span-7 space-y-6">
            {/* Contact Details */}
            <div className="rounded-[28px] sm:rounded-[32px] border border-black/8 bg-white p-6 sm:p-9 shadow-editorial space-y-5">
              <h2 className="font-editorial text-2xl text-black">
                Client Contact
              </h2>
              {CONTACT_FIELDS.map((field) => (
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
            </div>

            {/* Dedicated Delivery Address Section */}
            <div className="rounded-[28px] sm:rounded-[32px] border border-black/8 bg-white p-6 sm:p-9 shadow-editorial space-y-5">
              <h2 className="font-editorial text-2xl text-black">
                Delivery Address
              </h2>

              <div>
                <label
                  htmlFor="city"
                  className="block text-[11px] uppercase tracking-[0.2em] text-black/55 mb-2"
                >
                  City / Province (Cambodia)
                </label>
                <select
                  id="city"
                  name="city"
                  required
                  value={form.city}
                  onChange={(e) => handleProvinceChange(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-base text-black outline-none focus:border-black transition-colors duration-200"
                >
                  {CAMBODIA_PROVINCES.map((province) => (
                    <option key={province} value={province}>
                      {province}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="shipping_address"
                  className="block text-[11px] uppercase tracking-[0.2em] text-black/55 mb-2"
                >
                  Street Address
                </label>
                <input
                  id="shipping_address"
                  name="shipping_address"
                  required
                  type="text"
                  autoComplete="street-address"
                  placeholder="House, Street, Sangkat / Khan"
                  value={form.shipping_address}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      shipping_address: e.target.value,
                    }))
                  }
                  className="min-h-[48px] w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-base text-black placeholder:text-black/30 outline-none focus:border-black transition-colors duration-200"
                />
              </div>
            </div>

            {/* Dedicated Payment Method Section */}
            <div className="rounded-[28px] sm:rounded-[32px] border border-black/8 bg-white p-6 sm:p-9 shadow-editorial space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-editorial text-2xl text-black">
                  Payment Method
                </h2>
                {!isPhnomPenh && (
                  <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-black/55">
                    <Lock size={12} /> Provinces: ABA Only
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={!isPhnomPenh}
                  onClick={() =>
                    setForm((prev) => ({ ...prev, payment_method: "COD" }))
                  }
                  className={`pressable flex min-h-[64px] items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                    !isPhnomPenh
                      ? "border-black/8 bg-black/[0.03] text-black/35 cursor-not-allowed"
                      : form.payment_method === "COD"
                      ? "border-black bg-black text-white shadow-editorial"
                      : "border-black/15 bg-white text-black hover:border-black/40"
                  }`}
                >
                  <div>
                    <span className="block text-xs uppercase tracking-[0.18em] font-medium">
                      COD
                    </span>
                    <span
                      className={`mt-0.5 block text-[11px] ${
                        !isPhnomPenh
                          ? "text-black/35"
                          : form.payment_method === "COD"
                          ? "text-white/70"
                          : "text-black/55"
                      }`}
                    >
                      Cash on Delivery
                    </span>
                  </div>
                  {!isPhnomPenh ? <Lock size={16} /> : <Banknote size={18} />}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, payment_method: "ABA" }))
                  }
                  className={`pressable flex min-h-[64px] items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                    form.payment_method === "ABA"
                      ? "border-black bg-black text-white shadow-editorial"
                      : "border-black/15 bg-white text-black hover:border-black/40"
                  }`}
                >
                  <div>
                    <span className="block text-xs uppercase tracking-[0.18em] font-medium">
                      ABA
                    </span>
                    <span
                      className={`mt-0.5 block text-[11px] ${
                        form.payment_method === "ABA"
                          ? "text-white/70"
                          : "text-black/55"
                      }`}
                    >
                      ABA Pay / Transfer
                    </span>
                  </div>
                  <Landmark size={18} />
                </button>
              </div>

              {!isPhnomPenh && (
                <p className="text-xs text-black/55">
                  Cash on Delivery is locked outside Phnom Penh. Orders to{" "}
                  {form.city} are paid via ABA.
                </p>
              )}

              {error && <p className="text-sm text-red-700">{error}</p>}
            </div>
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
