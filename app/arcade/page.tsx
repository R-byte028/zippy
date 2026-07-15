import Link from "next/link";

export default function ArcadePage() {
  return (
    <main className="min-h-screen bg-void px-4 py-24 text-ink">
      <div className="mx-auto flex max-w-3xl flex-col rounded-3xl border border-white/10 bg-surface/80 p-8 shadow-[0_0_40px_rgba(123,92,255,0.08)]">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-shock">
          Coming soon
        </p>
        <h1 className="mt-4 font-display text-4xl md:text-5xl">Arcade</h1>
        <p className="mt-4 font-body text-base leading-relaxed text-muted">
          The arcade is on the way. Until then, jump back to the main page and keep exploring the community experience.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex w-fit items-center rounded-full bg-shock px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider text-ink transition-transform hover:scale-105"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
