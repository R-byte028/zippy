import Image from "next/image";

const MILESTONES = ["$3M", "$4M", "$5M", "$6M", "$7M", "$8M", "$9M", "$10M"];

export default function ChartClimb() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 md:px-8">
      <h2 className="section-heading text-center text-4xl text-ink md:text-5xl">
        ZIPPY CLIMBS THE CHART
      </h2>
      <p className="mt-3 text-center font-body text-muted">
        Step by step, candle by candle.
      </p>

      <div className="mt-12 flex items-end justify-center gap-3 overflow-x-auto pb-4">
        {MILESTONES.map((m, i) => (
          <div key={m} className="flex flex-col items-center gap-2">
            <div
              className="w-8 rounded-t bg-gradient-to-t from-volt/30 to-volt md:w-10"
              style={{ height: `${40 + i * 18}px` }}
            />
            <span className="font-mono text-xs text-muted">{m}</span>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Image
          src="/images/meme15.png"
          alt="ZIPPY mascot climbing candlestick chart"
          width={480}
          height={480}
          className="rounded-2xl"
        />
      </div>
    </section>
  );
}
