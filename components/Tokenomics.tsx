const STATS = [
  { value: "1,000,000,000", label: "Total Supply" },
  { value: "0 / 0", label: "Buy / Sell Tax" },
  { value: "100%", label: "Community Allocation" },
  { value: "0%", label: "Team Allocation" },
  { value: "24/7", label: "Market Access via Robinhood" },
  { value: "Fixed", label: "Supply Cap" },
];

export default function Tokenomics() {
  return (
    <section id="tokenomics" className="mx-auto max-w-6xl px-4 py-20 md:px-8 relative">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-volt/10 rounded-full blur-3xl" />
      </div>
      <h2 className="section-heading text-center text-4xl text-ink md:text-5xl">
        TOKENOMICS
      </h2>
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-surface to-surface2 p-6 text-center transition-all hover:border-volt/50 hover:shadow-[0_0_20px_rgba(230,255,60,0.1)]"
          >
            <div className="font-mono text-2xl font-bold text-volt md:text-3xl">
              {stat.value}
            </div>
            <div className="mt-2 font-mono text-xs uppercase tracking-wider text-muted">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
