export const PYTHON_API_URL =
  process.env.PYTHON_API_URL || "http://127.0.0.1:8000";

export const FALLBACK_PRODUCTS = [
  {
    id: 1,
    slug: "nocturne-peak-tuxedo",
    name: "Nocturne Peak Tuxedo",
    category: "tuxedo",
    subtitle: "Black barathea wool with silk grosgrain peak lapels",
    price_cents: 245000,
    fabric: "320g Italian Barathea Wool & Silk Grosgrain",
    fit: "Sculpted Evening Tailored",
    image: "/images/tuxedo-model.jpg",
    description:
      "Cut from dense black barathea wool with a matte finish that absorbs harsh flash. Hand-padded chest canvas, single silk-covered button, and jetted pockets.",
    editorial_note:
      "Designed for midnight rooms where silhouette speaks before color ever could. The high armhole lets you raise a glass without lifting the collar.",
    sizes: ["46", "48", "50", "52", "54"],
    featured: true,
    stock: 8,
  },
  {
    id: 2,
    slug: "atelier-double-breasted-suit",
    name: "Atelier Double-Breasted Suit",
    category: "suit",
    subtitle: "Six-on-two horn closure in chalk-black worsted",
    price_cents: 218000,
    fabric: "Super 150s Biella Worsted Wool",
    fit: "Architectural Regular",
    image: "/images/db-suit-model.jpg",
    description:
      "Six-on-two button stance with wide roped shoulders and a suppressed waist. Unvented back keeps the drape unbroken from shoulder blade to trouser break.",
    editorial_note:
      "Built around a floating horsehair canvas that molds to your posture after ten wears.",
    sizes: ["46", "48", "50", "52", "54"],
    featured: true,
    stock: 12,
  },
  {
    id: 3,
    slug: "monolith-business-suit",
    name: "Monolith Two-Piece Business Suit",
    category: "business-suit",
    subtitle: "Crisp high-twist wool for twelve-hour travel and boardrooms",
    price_cents: 179000,
    fabric: "High-Twist 280g Travel Wool",
    fit: "Modern Tapered",
    image: "/images/business-suit-model.jpg",
    description:
      "High-twist yarn springs back from creases after a flight. Two-button notch lapel, horn buttons, and double-pleated trousers with side adjusters.",
    editorial_note:
      "Sharp at 8:00 AM, unwrinkled at 10:00 PM. Zero belt loops for a clean waist line.",
    sizes: ["46", "48", "50", "52", "54"],
    featured: true,
    stock: 15,
  },
  {
    id: 4,
    slug: "ivoire-dinner-jacket-suit",
    name: "Ivoire & Obsidian Dinner Suit",
    category: "tuxedo",
    subtitle: "Ivory-white wool-silk jacket paired with black tuxedo trousers",
    price_cents: 265000,
    fabric: "70% Virgin Wool, 30% Mulberry Silk",
    fit: "Sharp Evening Cut",
    image: "/images/ivory-tuxedo-model.jpg",
    description:
      "Chalk-white shawl-collar dinner jacket with black silk braid trousers. Fully lined in breathable cupro with internal ticket pocket.",
    editorial_note:
      "Our purest expression of April: white light above, obsidian shadow below.",
    sizes: ["46", "48", "50", "52"],
    featured: true,
    stock: 6,
  },
  {
    id: 5,
    slug: "grenadine-obsidian-tie",
    name: "Garza Fina Black Silk Tie & Poplin Set",
    category: "tie",
    subtitle: "Seven-fold Como grenadine silk paired with crisp white poplin",
    price_cents: 24000,
    fabric: "100% Como Grenadine Silk",
    fit: "8cm Classic Blade",
    image: "/images/shirt-tie-model.jpg",
    description:
      "Woven on 1920s wooden looms in Como for an architectural, matte texture. Untipped seven-fold construction creates a deep dimple every time.",
    editorial_note:
      "A black tie should never look flat; grenadine catches light along every micro-weave.",
    sizes: ["One Size"],
    featured: true,
    stock: 30,
  },
  {
    id: 6,
    slug: "ivory-jacquard-silk-tie",
    name: "Chalk & Ink Silk Jacquard Tie",
    category: "tie",
    subtitle: "Monochrome hairline weave in heavyweight Italian silk",
    price_cents: 22000,
    fabric: "100% Jacquard Mulberry Silk",
    fit: "7.5cm Tailored Blade",
    image: "/images/shirt-tie-model.jpg",
    description:
      "Subtle black-on-white micro-herringbone woven into dense jacquard silk. Pure wool interlining keeps the knot structured all day.",
    editorial_note:
      "Pairs cleanly with a crisp white poplin shirt under the Monolith Business Suit.",
    sizes: ["One Size"],
    featured: false,
    stock: 25,
  },
  {
    id: 7,
    slug: "verona-penny-loafer",
    name: "Verona Box-Calf Penny Loafer",
    category: "loafer",
    subtitle: "Goodyear-welted French box calf with sculpted almond toe",
    price_cents: 68000,
    fabric: "Annonay French Box Calfskin",
    fit: "EU 40 - 45 (Standard D)",
    image: "/images/loafer-model.jpg",
    description:
      "Hand-lasted in Marche over an elongated almond last. Closed-channel oak-bark leather sole with beveled waist and stacked heel.",
    editorial_note:
      "Equally composed with unlined summer wool or sharp evening trousers.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    featured: true,
    stock: 14,
  },
  {
    id: 8,
    slug: "opera-patent-loafer",
    name: "Opera Grosgrain Evening Loafer",
    category: "loafer",
    subtitle: "Mirror-black patent calfskin with flat grosgrain bow",
    price_cents: 72000,
    fabric: "Mirror Patent Calf & Silk Grosgrain",
    fit: "EU 40 - 45 (Slim Evening)",
    image: "/images/loafer-model.jpg",
    description:
      "Whole-cut patent upper with minimal seams and a hand-tied grosgrain ribbon. Blake-stitched flexible sole for effortless movement.",
    editorial_note:
      "The final punctuation mark beneath the Nocturne Peak Tuxedo.",
    sizes: ["40", "41", "42", "43", "44"],
    featured: false,
    stock: 9,
  },
];

export const CATEGORY_LABELS = {
  all: "All Pieces",
  suit: "Suits",
  tuxedo: "Tuxedos",
  "business-suit": "Business Suits",
  tie: "Shirts & Ties",
  loafer: "Loafers",
};

export function formatPrice(cents) {
  return `$${(cents / 100).toLocaleString("en-US")}`;
}

export async function fetchProductsFromBackend(category = "all") {
  try {
    const qs =
      category && category !== "all"
        ? `?category=${encodeURIComponent(category)}`
        : "";
    const res = await fetch(`${PYTHON_API_URL}/api/products${qs}`, {
      next: { revalidate: 30 },
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.products)) return data.products;
    }
  } catch {
    // shortcut: fallback to static catalog when Python FastAPI is offline
  }
  if (category && category !== "all") {
    return FALLBACK_PRODUCTS.filter((p) => p.category === category);
  }
  return FALLBACK_PRODUCTS;
}

export async function fetchProductBySlug(slug) {
  try {
    const res = await fetch(
      `${PYTHON_API_URL}/api/products/${encodeURIComponent(slug)}`,
      { next: { revalidate: 30 } }
    );
    if (res.ok) {
      const data = await res.json();
      if (data.product) return data.product;
    }
  } catch {
    // fallback below
  }
  return FALLBACK_PRODUCTS.find((p) => p.slug === slug) || null;
}
