"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "WHY SOLANA?",
    a: "Because Solana is fast, low-cost, and built for the kind of always-on meme energy $ZIPPY runs on.",
  },
  {
    q: "WHAT IS $ZIPPY?",
    a: "A community-driven Solana memecoin with fixed supply and no team allocation. No hidden utility roadmap - just fast, and honest about it.",
  },
  {
    q: "WHERE CAN I BUY IT?",
    a: "On Solana once the launch goes live. We'll post the official contract address and launch details on X and Telegram - beware of anyone claiming early access.",
  },
  {
    q: "IS THERE A TEAM?",
    a: "A small group of contributors, public about who they are, with no special allocation set aside for themselves.",
  },
  {
    q: "WHAT'S THE SUPPLY?",
    a: "1,000,000,000 $ZIPPY, fixed. No minting, no inflation mechanism.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-20 md:px-8">
      <h2 className="section-heading text-center text-4xl text-ink md:text-5xl">
        FAQ
      </h2>
      <div className="mt-10 space-y-3">
        {FAQS.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={item.q}
              className="overflow-hidden rounded-xl border border-white/10 bg-surface"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-display text-base text-ink md:text-lg">
                  {item.q}
                </span>
                <span
                  className={`shrink-0 font-mono text-volt transition-transform ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
              {isOpen && (
                <p className="border-t border-white/10 px-5 py-4 font-body text-sm leading-relaxed text-muted">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
