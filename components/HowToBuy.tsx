import Image from "next/image";

const STEPS = [
  {
    num: "01",
    title: "SET UP A SOLANA WALLET",
    body: "Use a trusted Solana wallet like Phantom or Solflare and keep your recovery phrase private.",
  },
  {
    num: "02",
    title: "ADD SOL",
    body: "Send SOL to your wallet for swaps and network fees before the launch goes live.",
  },
  {
    num: "03",
    title: "SWAP FOR $ZIPPY",
    body: "Use the official contract address from our X or Telegram and swap through a supported Solana DEX.",
  },
  {
    num: "04",
    title: "HOLD & ZAP",
    body: "That's it. Welcome in. Stay sharp, verify links, and never trust fake early-access offers.",
  },
];

export default function HowToBuy() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-4 py-20 md:px-8">
      <h2 className="section-heading text-center text-4xl text-ink md:text-5xl">
        HOW TO BUY
      </h2>
      <div className="mt-12 grid gap-10 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          {STEPS.map((step) => (
            <div key={step.num} className="flex gap-4">
              <span className="font-mono text-2xl font-bold text-volt">{step.num}</span>
              <div>
                <h3 className="font-display text-lg text-ink">{step.title}</h3>
                <p className="mt-1 font-body text-sm text-muted">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
        <Image
          src="/images/meme14.png"
          alt="How to buy ZIPPY on Solana"
          width={560}
          height={640}
          className="rounded-2xl"
        />
      </div>
    </section>
  );
}
