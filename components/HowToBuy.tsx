import Image from "next/image";

const STEPS = [
  {
    num: "01",
    title: "OPEN ROBINHOOD",
    body: "Already have the app? Good. If not, download it and verify your account.",
  },
  {
    num: "02",
    title: "FUND YOUR ACCOUNT",
    body: "Add cash via bank transfer, debit card, or use your existing balance.",
  },
  {
    num: "03",
    title: "SEARCH $ZIPPY",
    body: "Find it in the crypto tab once trading opens, and place your order.",
  },
  {
    num: "04",
    title: "HOLD & ZAP",
    body: "That's it. Welcome in. No wallet setup, no seed phrase to lose.",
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
          alt="How to buy ZIPPY on Robinhood"
          width={560}
          height={640}
          className="rounded-2xl"
        />
      </div>
    </section>
  );
}
