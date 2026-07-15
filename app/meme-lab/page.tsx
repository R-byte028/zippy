import Link from "next/link";

export default function MemeLabPage() {
  return (
    <main className="min-h-screen bg-void px-4 py-24 text-ink">
      <div className="mx-auto flex max-w-3xl flex-col rounded-3xl border border-white/10 bg-surface/80 p-8 shadow-[0_0_40px_rgba(230,255,60,0.08)]">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-volt">
          Coming soon
        </p>
        <h1 className="mt-4 font-display text-4xl md:text-5xl">Meme Lab</h1>
        <p className="mt-4 font-body text-base leading-relaxed text-muted">
          This experience is currently being built. For now, head back to the main site and keep the momentum going.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex w-fit items-center rounded-full bg-volt px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider text-void transition-transform hover:scale-105"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
