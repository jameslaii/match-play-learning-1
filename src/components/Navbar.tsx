"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "#source", label: "Source" },
  { href: "#two-clocks", label: "Two Clocks" },
  { href: "#pillars", label: "Four Pillars" },
  { href: "#instruments", label: "Court Instruments" },
];

export function Navbar() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 24);
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Primary navigation"
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-linen/92 backdrop-blur-md border-b border-ink/12"
          : "bg-linen/80 border-b border-ink/8"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <a
          href="#"
          className="group flex items-baseline gap-3 text-ink focus:outline-none"
        >
          <span className="font-display text-xl font-medium tracking-tight text-forest sm:text-2xl">
            Match Play Learning
          </span>
          <span className="font-mono-label text-[10px] text-clay border-l border-ink/20 pl-3">
            No. 01
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono-label text-[11px] text-ink-muted transition-colors hover:text-forest"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#instruments"
          className="font-mono-label text-[10px] border border-forest/30 px-3.5 py-1.5 text-forest transition-colors hover:bg-forest hover:text-linen"
        >
          Practice Tools
        </a>
      </div>

      {/* Whisper-thin reading progress court line */}
      <div className="h-[1.5px] w-full bg-transparent">
        <div
          className="h-full bg-clay transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </nav>
  );
}
