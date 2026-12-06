import Link from "next/link";

export const metadata = {
  title: "Atelier — April",
  description:
    "Inside the April tailoring house: canvas, wool weight, and monochrome discipline.",
};

const CRAFT_NOTES = [
  {
    code: "I",
    title: "Full Floating Canvas",
    detail:
      "Every April jacket is built over an unglued horsehair chest piece that breathes and settles to your shoulders over time.",
  },
  {
    code: "II",
    title: "High Armholes, Clean Pitch",
    detail:
      "Raising the scye lets your arm move freely while keeping the collar locked against your shirt.",
  },
  {
    code: "III",
    title: "Monochrome Cloth Library",
    detail:
      "320g Biella barathea, Super 150s worsted, and Como seven-fold grenadine silk chosen strictly in white, ivory, and obsidian.",
  },
];

export default function AtelierPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8 pt-32 pb-16">
      <div className="max-w-3xl">
        <p className="text-[11px] uppercase tracking-[0.25em] text-black/45">
          The Atelier
        </p>
        <h1 className="font-editorial mt-4 text-5xl sm:text-7xl leading-[0.98] text-black">
          Architecture worn close to the skin.
        </h1>
        <p className="mt-6 text-base sm:text-lg leading-relaxed text-black/65">
          April was founded on a strict rule: strip away seasonal noise until
          only cut, fabric tension, and light against shadow remain.
        </p>
      </div>

      {/* Editorial Lookbook Panel */}
      <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-[36px] border border-black/8 bg-white p-8 sm:p-14 shadow-float">
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-black/45">
              Study 01 · Proportions
            </span>
            <h2 className="font-editorial mt-3 text-4xl text-black">
              The 9.5cm Peak &amp; Unvented Back
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-black/65">
              Our evening jackets pair a decisive 9.5cm silk grosgrain peak with
              an unvented back panel. From across a room, the silhouette reads
              as a single unbroken column.
            </p>
          </div>
          <div className="mt-8">
            <Link
              href="/product/nocturne-peak-tuxedo"
              className="pressable inline-flex items-center rounded-full bg-black px-6 py-3 text-xs uppercase tracking-[0.2em] text-white"
            >
              Inspect Nocturne Tuxedo &rarr;
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl bg-[#0A0A0A] p-10 text-white flex flex-col justify-between min-h-[300px]">
          <svg viewBox="0 0 300 180" className="w-full h-44" fill="none">
            <path
              d="M40 150 C 90 40, 210 40, 260 150"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeDasharray="4 6"
              opacity="0.55"
            />
            <path
              d="M110 34 L150 112 L190 34"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
            <circle cx="150" cy="134" r="4" fill="#FFFFFF" />
          </svg>
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/55 border-t border-white/15 pt-4">
            <span>Hand-Basted Lapel Roll</span>
            <span>Milan · London</span>
          </div>
        </div>
      </div>

      {/* Craft Pillars */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {CRAFT_NOTES.map((note) => (
          <div
            key={note.code}
            className="rounded-[28px] border border-black/8 bg-white p-8 shadow-editorial"
          >
            <span className="font-editorial italic text-3xl text-black/40">
              {note.code}
            </span>
            <h3 className="font-editorial mt-4 text-2xl text-black">
              {note.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-black/60">
              {note.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
