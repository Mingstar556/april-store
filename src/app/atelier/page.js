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
    <div className="bg-[#F6F5F1] min-h-screen pt-32 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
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
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-[36px] border border-black/10 bg-white p-6 sm:p-10 shadow-float items-center">
          <div className="lg:col-span-6 p-2 sm:p-4 flex flex-col justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-black/45">
                Study 01 · Proportions
              </span>
              <h2 className="font-editorial mt-3 text-4xl text-black">
                The 9.5cm Peak &amp; Unvented Back
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-black/65">
                Our evening jackets pair a decisive 9.5cm silk grosgrain peak
                with an unvented back panel. From across a room, the silhouette
                reads as a single unbroken column.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/product/nocturne-peak-tuxedo"
                className="pressable inline-flex items-center rounded-full bg-black px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-white"
              >
                Inspect Nocturne Tuxedo &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden rounded-[26px] bg-[#0A0A0A]">
            <img
              src="/images/ivory-tuxedo-model.jpg"
              alt="April Atelier Ivory Dinner Jacket"
              className="aspect-[4/3] w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Craft Pillars */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-8">
          {CRAFT_NOTES.map((note) => (
            <div
              key={note.code}
              className="min-w-0 rounded-2xl sm:rounded-[28px] border border-black/10 bg-white p-4 sm:p-8 shadow-editorial"
            >
              <span className="font-editorial italic text-xl sm:text-3xl text-black/40">
                {note.code}
              </span>
              <h3 className="font-editorial mt-2 sm:mt-4 text-base sm:text-2xl text-black">
                {note.title}
              </h3>
              <p className="mt-1.5 sm:mt-3 text-[11px] sm:text-sm leading-relaxed text-black/60">
                {note.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
