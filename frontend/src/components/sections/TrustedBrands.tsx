"use client";

const innovativeLogos = [
  {
    name: "Quantum Bridge",
    icon: (
      <svg className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="8" />
        <path d="M16 16l4 4" />
      </svg>
    )
  },
  {
    name: "Helix Systems",
    icon: (
      <svg className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M6 4v16M18 4v16M6 12h12" />
      </svg>
    )
  },
  {
    name: "Stratos AI",
    icon: (
      <svg className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 17 22 12" />
      </svg>
    )
  },
  {
    name: "Pinnacle Labs",
    icon: (
      <svg className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M12 3L2 21h20L12 3z" />
      </svg>
    )
  },
  {
    name: "Vertex Cloud",
    icon: (
      <svg className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M4 4l8 16L20 4" />
      </svg>
    )
  },
  {
    name: "Orbital Data",
    icon: (
      <svg className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 9 9" />
      </svg>
    )
  },
  {
    name: "Fusion Works",
    icon: (
      <svg className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M5 4h14M5 12h10M5 20h6" />
      </svg>
    )
  }
];

export default function TrustedBrands() {
  return (
    <section className="relative z-20 w-full bg-white border-y border-slate-200/80 py-10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-[1px] bg-slate-300 flex-grow max-w-xs sm:max-w-md" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-500 font-heading text-center whitespace-nowrap">
            Trusted by Innovative Teams Worldwide
          </span>
          <div className="h-[1px] bg-slate-300 flex-grow max-w-xs sm:max-w-md" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-8 md:gap-x-12 gap-y-4">
          {innovativeLogos.map((brand) => (
            <div key={brand.name} className="flex items-center gap-2 group opacity-85 hover:opacity-100 transition-opacity">
              <div className="flex items-center justify-center">
                {brand.icon}
              </div>
              <span className="text-xs sm:text-sm font-bold text-slate-700 font-heading tracking-tight">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
