"use client";

import { useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("$ZIPPY");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — fail silently, button still shows the ticker.
    }
  };

  return (
    <section id="top" className="relative overflow-hidden px-4 pb-20 pt-16 md:px-8 md:pt-24">
      {/* Animated background elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-volt/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-shock/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center relative z-10">
        <span className="rounded-full border border-shock/50 bg-shock/10 px-4 py-1 font-mono text-xs uppercase tracking-widest text-shock">
          Coming to Robinhood
        </span>

        <h1 className="font-display text-5xl leading-[0.95] text-ink sm:text-7xl md:text-8xl">
          JUST A{" "}
          <span className="animate-flicker text-volt">FAST</span>
          <br />
          THING
        </h1>

        <p className="max-w-xl font-body text-base text-muted md:text-lg">
          $ZIPPY is landing on Robinhood. No confusing wallets, no seed
          phrases — buy it the same way you buy anything else on the app.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#buy"
            className="animate-pulseVolt rounded-full bg-volt px-8 py-3 font-mono text-sm font-bold uppercase tracking-wider text-void transition-transform hover:scale-105"
          >
            Buy $ZIPPY
          </a>
          <a
            href="https://t.me/PPY_RH"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 px-8 py-3 font-mono text-sm font-bold uppercase tracking-wider text-ink transition-colors hover:border-volt hover:text-volt"
          >
            Join Telegram
          </a>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-3 rounded-full border border-white/10 bg-surface px-5 py-2 font-mono text-sm text-ink transition-colors hover:border-volt"
        >
          <span className="text-muted">TICKER</span>
          <span className="text-volt">$ZIPPY</span>
          <span className="text-xs text-muted">{copied ? "COPIED" : "COPY"}</span>
        </button>

        <Image
          src="/images/Hero.png"
          alt="ZIPPY mascot"
          width={640}
          height={640}
          priority
          className="mt-6 rounded-2xl"
        />
      </div>
    </section>
  );
}
