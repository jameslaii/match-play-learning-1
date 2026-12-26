"use client";

import { useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { SOURCE_DATA } from "@/data/content";

export function SourceFolio() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="source"
      aria-labelledby="source-heading"
      className="relative bg-forest text-linen"
    >
      {/* Fine brass court-line top border */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-brass/65 to-transparent" />

      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-28">
        {/* Header Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-linen/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-label text-[11px] text-brass">
              Primary Source Citation · Intellectual Provenance
            </p>
            <h2
              id="source-heading"
              className="mt-3 font-display text-3xl font-normal tracking-tight text-linen sm:text-5xl"
            >
              On Thinking About{" "}
              <span className="italic text-brass">Your Thinking</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <a
              href={SOURCE_DATA.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border border-brass/45 px-4 py-2 font-mono-label text-[10.5px] text-linen transition-colors hover:border-brass hover:bg-brass hover:text-forest"
            >
              <span>Original Post by {SOURCE_DATA.authorHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <p className="font-mono text-[11px] text-linen/60">
              {SOURCE_DATA.date} · {SOURCE_DATA.neuroscienceAnchor}
            </p>
          </div>
        </div>

        {/* Curated Verbatim Pull Quotes */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {SOURCE_DATA.featuredQuotes.map((item, idx) => (
            <figure
              key={idx}
              className="flex flex-col justify-between border-l border-brass/35 pl-6"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="font-display text-4xl leading-none text-brass/70"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-1 font-display text-xl italic leading-relaxed text-linen/95 sm:text-[1.42rem]">
                  {item.quote}
                </blockquote>
              </div>
              <figcaption className="mt-6 font-mono-label text-[9.5px] text-brass/85">
                — {SOURCE_DATA.authorHandle} · {item.context}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Companion Essay Citation + Expandable Excerpts */}
        <div className="mt-14 border border-linen/15 bg-forest-soft/55 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <div>
                <p className="font-mono-label text-[10px] text-brass">
                  Quoted Companion Essay · {SOURCE_DATA.companionDate}
                </p>
                <p className="mt-1 font-display text-xl text-linen sm:text-2xl">
                  &ldquo;{SOURCE_DATA.articleTitle}&rdquo;
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex shrink-0 items-center gap-2 border border-linen/25 px-4 py-2 font-mono-label text-[10px] text-linen transition-colors hover:border-brass hover:text-brass cursor-pointer"
            >
              <span>
                {expanded ? "Hide Source Notes" : "Read Core Source Notes"}
              </span>
              {expanded ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {expanded && (
            <div className="mt-8 grid gap-6 border-t border-linen/15 pt-8 md:grid-cols-2">
              {SOURCE_DATA.excerpts.map((excerpt) => (
                <div key={excerpt.heading} className="space-y-2">
                  <h3 className="font-mono-label text-[10.5px] text-brass">
                    {excerpt.heading}
                  </h3>
                  <p className="text-sm leading-relaxed text-linen/82">
                    {excerpt.body}
                  </p>
                </div>
              ))}
              <div className="flex flex-col justify-end border-t border-linen/10 pt-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
                <p className="text-xs text-linen/65">
                  Source attribution:{" "}
                  <a
                    href={SOURCE_DATA.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-brass/60 underline-offset-4 hover:text-brass"
                  >
                    x.com/alexeixbt/status/2136479110209716536
                  </a>
                </p>
                <a
                  href={SOURCE_DATA.articleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 font-mono-label text-[10px] text-brass hover:underline md:mt-0"
                >
                  <span>Open Companion X Article</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-brass/65 to-transparent" />
    </section>
  );
}
