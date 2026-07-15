"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#tokenomics", label: "Tokenomics" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#how", label: "How to Buy" },
  { href: "#memes", label: "Memes" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-void/90 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-2 font-display text-xl text-ink">
          <span className="text-volt">⚡</span>ZIPPY
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-volt"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#buy"
          className="rounded-full bg-volt px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-void transition-transform hover:scale-105"
        >
          Buy $ZIPPY
        </a>
      </div>
    </header>
  );
}
