const brands = [
  "American Tourister",
  "Safari",
  "Wildcraft",
  "Skybags",
  "VIP",
  "Aristocrat",
  "Lavie",
  "Fastrack",
  "Samsonite",
  "Tommy Hilfiger",
  "Caprese",
  "Hidesign",
];

export default function BrandsMarquee() {
  return (
    <section className="py-12 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-6 text-center">
        <span className="text-sm text-gray-400 font-medium uppercase tracking-wider">
          Trusted Brands We Carry
        </span>
      </div>
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex animate-marquee gap-12 whitespace-nowrap hover:[animation-play-state:paused]">
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-gray-50 rounded-xl px-6 py-3 flex-shrink-0 hover:bg-brand-50 hover:text-brand-600 transition-colors cursor-default"
            >
              <span className="text-2xl">👝</span>
              <span className="font-semibold text-gray-700 text-sm">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
