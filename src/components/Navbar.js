"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useBag } from "@/context/BagContext";

const NAV_LINKS = [
  { href: "/", label: "Showcase" },
  { href: "/collections", label: "Collections" },
  { href: "/atelier", label: "Atelier" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { count, openCart } = useBag();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);
  const drawerRef = useRef(null);
  const mobileLinksRef = useRef([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" }
    );
  }, []);

  useEffect(() => {
    if (!drawerRef.current) return;
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        drawerRef.current,
        { opacity: 0, y: -14 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }
      );
      gsap.fromTo(
        mobileLinksRef.current,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.06,
        }
      );
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        ref={navRef}
        className="fixed inset-x-0 top-0 z-40 px-4 sm:px-8 transition-all duration-500"
        style={{ paddingTop: "max(0.85rem, env(safe-area-inset-top))" }}
      >
        <nav
          aria-label="Primary"
          className={`mx-auto grid max-w-6xl grid-cols-3 items-center rounded-full px-5 sm:px-7 py-3 transition-all duration-500 ${
            scrolled
              ? "glass-surface shadow-editorial"
              : "bg-white/75 backdrop-blur-md border border-black/8 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.08)]"
          }`}
        >
          {/* Left: Brand Logo "April" */}
          <div className="flex items-center gap-3 justify-self-start">
            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden pressable flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/85 text-black"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
            <Link
              href="/"
              className="font-editorial text-2xl sm:text-[34px] font-medium tracking-[-0.03em] text-black leading-none select-none"
            >
              April
            </Link>
          </div>

          {/* Center: Page Links */}
          <div className="hidden md:flex items-center justify-center gap-8 justify-self-center">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative text-xs uppercase tracking-[0.22em] text-black/75 hover:text-black transition-colors py-1"
                >
                  {link.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[1px] bg-black transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
          <div className="md:hidden" />

          {/* Right: Slide-over Cart Button */}
          <div className="flex items-center justify-self-end">
            <button
              type="button"
              onClick={openCart}
              className="pressable flex min-h-[40px] items-center gap-1.5 sm:gap-2 rounded-full bg-black px-3.5 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase text-white shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)]"
            >
              <ShoppingCart size={13} strokeWidth={1.75} />
              <span>Cart</span>
              <span
                key={count}
                className="animate-badge-pop inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-white text-[10px] font-semibold text-black px-1 tabular-nums"
              >
                {count}
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Height Glass Drawer */}
      {mobileOpen && (
        <div
          ref={drawerRef}
          className="fixed inset-0 z-30 md:hidden glass-surface flex flex-col justify-between px-7 pb-10"
          style={{
            height: "100dvh",
            paddingTop: "calc(5.5rem + env(safe-area-inset-top))",
            paddingBottom: "max(2.5rem, env(safe-area-inset-bottom))",
          }}
        >
          <div className="flex flex-col gap-6 mt-6">
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                ref={(el) => {
                  mobileLinksRef.current[idx] = el;
                }}
                onClick={() => setMobileOpen(false)}
                className="font-editorial text-4xl tracking-tight text-black border-b border-black/10 pb-4 flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-xs font-sans uppercase tracking-[0.2em] text-black/45">
                  0{idx + 1}
                </span>
              </Link>
            ))}
            <button
              type="button"
              ref={(el) => {
                mobileLinksRef.current[3] = el;
              }}
              onClick={() => {
                setMobileOpen(false);
                openCart();
              }}
              className="font-editorial text-4xl tracking-tight text-black border-b border-black/10 pb-4 flex items-center justify-between text-left"
            >
              <span>Cart ({count})</span>
              <span className="text-xs font-sans uppercase tracking-[0.2em] text-black/45">
                04
              </span>
            </button>
          </div>

          <div className="border-t border-black/10 pt-5 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-black/55">
            <span>April Tailoring</span>
            <span>White &amp; Obsidian</span>
          </div>
        </div>
      )}
    </>
  );
}
