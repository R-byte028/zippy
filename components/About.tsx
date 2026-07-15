import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 md:px-8">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <Image
          src="/images/about.png"
          alt="ZIPPY origin story scene"
          width={560}
          height={560}
          className="rounded-2xl"
        />
        <div>
          <h2 className="section-heading text-4xl text-ink md:text-5xl">
            WHO IS <span className="text-volt">ZIPPY</span>?
          </h2>
          <p className="mt-6 font-body text-base leading-relaxed text-muted md:text-lg">
            Every cycle needs a coin that moves faster than the news can
            cover it. ZIPPY showed up the moment Robinhood opened the door —
            no bridges, no gas fees to figure out, just a ticker in an app
            you already have.
          </p>
          <p className="mt-4 font-body text-base leading-relaxed text-muted md:text-lg">
            It&apos;s not trying to be the next serious asset. It&apos;s trying to be
            the fastest thing on your screen.
          </p>
        </div>
      </div>
    </section>
  );
}
