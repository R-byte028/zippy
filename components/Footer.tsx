export default function Footer() {
  return (
    <>
      <section id="buy" className="border-t border-white/10 bg-surface px-4 py-20 text-center md:px-8">
        <h2 className="section-heading text-4xl text-ink md:text-6xl">
          FEEL THE <span className="text-volt">VOLTS</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl font-body text-muted">
          $ZIPPY is launching on Solana. Get ready.
        </p>
        <a
          href="#top"
          className="mt-8 inline-block animate-pulseVolt rounded-full bg-volt px-8 py-3 font-mono text-sm font-bold uppercase tracking-wider text-void transition-transform hover:scale-105"
        >
          Join the Launch
        </a>
      </section>

      <footer className="px-4 py-10 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2 font-display text-xl text-ink">
            <span className="text-volt">⚡</span>ZIPPY
          </div>
          <div className="flex gap-6 font-mono text-xs uppercase tracking-wider text-muted">
            <a href="https://x.com/PpY_RH" target="_blank" rel="noopener noreferrer" className="hover:text-volt">
              X
            </a>
            <a href="https://t.me/PPY_RH" target="_blank" rel="noopener noreferrer" className="hover:text-volt">
              Telegram
            </a>
          </div>
          <p className="font-mono text-[11px] text-muted">© 2026 ZIPPY</p>
          <p className="max-w-md font-mono text-[11px] text-muted">
            $ZIPPY is a memecoin for entertainment purposes. Not investment
            advice. Cryptocurrency involves risk — do your own research.
          </p>
        </div>
      </footer>
    </>
  );
}
