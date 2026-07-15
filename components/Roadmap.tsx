const PHASES = [
  {
    tag: "PHASE 1",
    title: "LAUNCH",
    body: "Community fair start, first wave of holders onboarded through a coordinated push across X and Telegram.",
  },
  {
    tag: "PHASE 2",
    title: "ROBINHOOD LISTING",
    body: "$ZIPPY goes live on Robinhood. Trending pushes, tracker listings, and a creator-led content wave.",
  },
  {
    tag: "PHASE 3",
    title: "EXPANSION",
    body: "Additional exchange listings, official merch drop, and partnerships with the loudest voices in the space.",
  },
  {
    tag: "PHASE 4",
    title: "TOP TIER",
    body: "Top-100 by market cap, mainstream recognition, and a community treasury funding what comes next.",
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="mx-auto max-w-6xl px-4 py-20 md:px-8 relative">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-1/2 left-0 w-96 h-96 bg-shock/10 rounded-full blur-3xl" />
      </div>
      <h2 className="section-heading text-center text-4xl text-ink md:text-5xl">
        THE ROADMAP
      </h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {PHASES.map((phase) => (
          <div
            key={phase.tag}
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-surface to-surface2 p-6 transition-all hover:border-shock/50 hover:shadow-[0_0_20px_rgba(123,92,255,0.1)]"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-shock">
              {phase.tag}
            </span>
            <h3 className="mt-2 font-display text-2xl text-ink">{phase.title}</h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              {phase.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
