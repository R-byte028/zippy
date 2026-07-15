import Image from "next/image";

const MEME_CAPTIONS = [
  "ZAP!",
  "FAST AF",
  "NO CAP",
  "TO THE APP",
  "STAY VOLTED",
  "SPEED RUN",
  "FEEL IT",
  "DEGEN MODE",
  "ZIPPY GANG",
  "LIGHTNING",
  "ZERO SECONDS",
  "IN THE APP",
];

export default function MemeWall() {
  return (
    <section id="memes" className="mx-auto max-w-6xl px-4 py-20 md:px-8">
      <h2 className="section-heading text-center text-4xl text-ink md:text-5xl">
        ZIPPY MEME WALL
      </h2>
      <p className="mt-3 text-center font-body text-muted">
        Tag us to get pinned here.
      </p>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {MEME_CAPTIONS.map((caption, i) => (
          <div key={i} className="flex flex-col gap-2">
            <Image
              src={`/images/meme${i + 2}.png`}
              alt={`Community meme ${i + 1}`}
              width={300}
              height={300}
              className="rounded-xl"
            />
            <span className="text-center font-mono text-xs uppercase tracking-wider text-muted">
              {caption}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
