const PHRASES = [
  "ZIPPY",
  "FAST OR LAST",
  "ON ROBINHOOD SOON",
  "NO SEED PHRASE NEEDED",
  "ZAP IT",
  "SPEED IS THE POINT",
];

export default function Marquee() {
  const loop = [...PHRASES, ...PHRASES];

  return (
    <div className="overflow-hidden border-y border-white/10 bg-surface py-3">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {loop.map((phrase, i) => (
          <span
            key={i}
            className="font-display text-2xl tracking-wide text-ink/90"
          >
            {phrase} <span className="text-volt">⚡</span>
          </span>
        ))}
      </div>
    </div>
  );
}
