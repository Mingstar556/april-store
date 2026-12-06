import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-black/10 bg-white px-6 sm:px-10 py-16">
      <div className="mx-auto max-w-6xl">
        {/* Hand-drawn basting stitch accent */}
        <svg
          viewBox="0 0 600 16"
          className="w-48 h-4 text-black/30 mb-10"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 8 C 80 2, 160 14, 240 8 C 320 2, 420 14, 598 7"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
        </svg>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <p className="font-editorial text-4xl tracking-tight text-black">
              April
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-black/60">
              Men&apos;s formal and business tailoring pared back to pure
              silhouette, white light, and black shadow.
            </p>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-black/45 mb-4">
              House
            </p>
            <ul className="space-y-3 text-sm text-black/80">
              <li>
                <Link href="/" className="hover:text-black transition-colors">
                  3D Showcase
                </Link>
              </li>
              <li>
                <Link
                  href="/collections"
                  className="hover:text-black transition-colors"
                >
                  Collections
                </Link>
              </li>
              <li>
                <Link
                  href="/atelier"
                  className="hover:text-black transition-colors"
                >
                  Atelier &amp; Craft
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-black/45 mb-4">
              Client Care
            </p>
            <ul className="space-y-3 text-sm text-black/80">
              <li>
                <Link href="/bag" className="hover:text-black transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link
                  href="/checkout"
                  className="hover:text-black transition-colors"
                >
                  Private Checkout
                </Link>
              </li>
              <li className="text-black/50">Bespoke Fittings · By Appointment</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-black/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-black/45">
          <span>&copy; 2026 April. All rights reserved.</span>
          <span>Suits · Tuxedos · Ties · Loafers</span>
        </div>
      </div>
    </footer>
  );
}
