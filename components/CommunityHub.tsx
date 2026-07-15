export default function CommunityHub() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 md:px-8 relative">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-volt/5 rounded-full blur-3xl" />
      </div>
      <h2 className="section-heading text-center text-4xl text-ink md:text-5xl">
        PLAY WITH ZIPPY
      </h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <a
          href="/meme-lab"
          className="group rounded-2xl border border-white/10 bg-gradient-to-br from-surface to-surface2 p-8 transition-all hover:border-volt/50 hover:shadow-[0_0_20px_rgba(230,255,60,0.1)]"
        >
          <span className="font-display text-2xl text-ink">🎨 MEME LAB</span>
          <p className="mt-3 font-body text-sm text-muted">
            Upload a photo, drop ZIPPY stickers on it, and export your meme in
            seconds.
          </p>
          <span className="mt-4 inline-block font-mono text-xs uppercase tracking-wider text-volt group-hover:underline">
            Cook a meme →
          </span>
        </a>
        <a
          href="/arcade"
          className="group rounded-2xl border border-white/10 bg-gradient-to-br from-surface to-surface2 p-8 transition-all hover:border-shock/50 hover:shadow-[0_0_20px_rgba(123,92,255,0.1)]"
        >
          <span className="font-display text-2xl text-ink">🕹️ ARCADE</span>
          <p className="mt-3 font-body text-sm text-muted">
            A quick browser game. Beat the high score, screenshot it, post it.
          </p>
          <span className="mt-4 inline-block font-mono text-xs uppercase tracking-wider text-shock group-hover:underline">
            Enter arcade →
          </span>
        </a>
      </div>
    </section>
  );
}
