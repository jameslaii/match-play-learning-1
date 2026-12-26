"use client";

import { useState } from "react";
import { Check, Copy, Printer, RotateCcw } from "lucide-react";

const ERROR_BUCKETS = [
  {
    key: "tactical",
    label: "Tactical",
    hint: "Low-percentage target, wrong pattern, premature winner",
    remedy: "Change the target or pattern immediately—do not swing harder at the same play.",
  },
  {
    key: "positioning",
    label: "Positioning",
    hint: "Late split-step, crowded spacing, off-balance contact",
    remedy: "Prioritize an earlier split-step and one extra recovery step before touching mechanics.",
  },
  {
    key: "technical",
    label: "Technical",
    hint: "Contact point late/early, rushed toss, shortened finish",
    remedy: "Pick one single feel cue (e.g., high toss / full extension)—never a multi-part swing checklist.",
  },
  {
    key: "attentional",
    label: "Attentional",
    hint: "Rushing between points, scoreboard drift, anger carryover",
    remedy: "Slow down. Walk to the back fence and enforce the full 20-second reset on every point.",
  },
] as const;

type BucketKey = (typeof ERROR_BUCKETS)[number]["key"];

export function ChangeoverCard() {
  const [counts, setCounts] = useState<Record<BucketKey, number>>({
    tactical: 0,
    positioning: 0,
    technical: 0,
    attentional: 0,
  });
  const [falsificationRule, setFalsificationRule] = useState("");
  const [comfortCheck, setComfortCheck] = useState("");
  const [copied, setCopied] = useState(false);

  const totalErrors = Object.values(counts).reduce((sum, n) => sum + n, 0);
  const dominantBucket =
    totalErrors > 0
      ? ERROR_BUCKETS.reduce((top, curr) =>
          counts[curr.key] > counts[top.key] ? curr : top
        )
      : null;

  const increment = (key: BucketKey) => {
    setCounts((prev) => ({ ...prev, [key]: prev[key] + 1 }));
  };

  const resetAll = () => {
    setCounts({ tactical: 0, positioning: 0, technical: 0, attentional: 0 });
    setFalsificationRule("");
    setComfortCheck("");
  };

  const copyAudit = async () => {
    const summary = [
      "90-SECOND CHANGEOVER AUDIT (Match Play Learning 1)",
      `Error Breakdown (${totalErrors} logged): Tactical ${counts.tactical} | Positioning ${counts.positioning} | Technical ${counts.technical} | Attentional ${counts.attentional}`,
      dominantBucket
        ? `Primary Signal: ${dominantBucket.label} — ${dominantBucket.remedy}`
        : "Primary Signal: None logged yet",
      `Falsification Trigger: ${falsificationRule || "(not set)"}`,
      `Comfort vs. Effectiveness: ${comfortCheck || "(not set)"}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="relative border border-ink/16 bg-paper p-6 sm:p-10">
      {/* Classic Linen Club Card Double Rule */}
      <div className="pointer-events-none absolute inset-2.5 border border-ink/8" />

      <div className="relative">
        <div className="flex flex-col justify-between gap-4 border-b border-ink/12 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-[10px] text-clay">
              Instrument 02 · Courtside Bench Protocol
            </p>
            <h3 className="mt-2 font-display text-3xl font-normal text-forest sm:text-4xl">
              The 90-Second Changeover Card
            </h3>
          </div>

          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={copyAudit}
              className="inline-flex items-center gap-1.5 border border-ink/20 px-3 py-1.5 font-mono-label text-[10px] text-ink transition-colors hover:border-forest hover:text-forest cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-forest" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 border border-ink/20 px-3 py-1.5 font-mono-label text-[10px] text-ink transition-colors hover:border-forest hover:text-forest cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Card</span>
            </button>
            <button
              type="button"
              onClick={resetAll}
              aria-label="Reset changeover audit"
              className="inline-flex items-center border border-ink/20 p-1.5 text-ink-muted transition-colors hover:border-ink hover:text-ink cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Question 1: Reality Check Tally */}
        <div className="mt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono-label text-[10.5px] text-forest">
              01 · Reality Check — Tap what actually caused your last lost points
            </p>
            <span className="font-mono text-xs tabular-nums text-ink-muted">
              {totalErrors} {totalErrors === 1 ? "point" : "points"} logged
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ERROR_BUCKETS.map((bucket) => {
              const count = counts[bucket.key];
              const isTop = dominantBucket?.key === bucket.key && count > 0;
              return (
                <button
                  key={bucket.key}
                  type="button"
                  onClick={() => increment(bucket.key)}
                  className={`group flex flex-col justify-between border p-4 text-left transition-all cursor-pointer ${
                    isTop
                      ? "border-clay bg-clay/[0.06]"
                      : "border-ink/14 bg-linen/50 hover:border-forest"
                  }`}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-xl font-medium text-ink">
                      {bucket.label}
                    </span>
                    <span
                      className={`font-display text-3xl tabular-nums ${
                        isTop ? "text-clay" : "text-forest"
                      }`}
                    >
                      {count}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {bucket.hint}
                  </p>
                  <span className="mt-3 font-mono-label text-[9px] text-forest/70 group-hover:text-forest">
                    + Tap to tally
                  </span>
                </button>
              );
            })}
          </div>

          {dominantBucket && (
            <div className="mt-4 border-l-2 border-clay bg-linen/80 px-4 py-3 text-sm">
              <span className="font-mono-label text-[10px] text-clay">
                Objective Signal · {dominantBucket.label}
              </span>
              <p className="mt-1 text-ink">{dominantBucket.remedy}</p>
            </div>
          )}
        </div>

        {/* Questions 2 & 3 */}
        <div className="mt-8 grid gap-6 border-t border-ink/10 pt-8 md:grid-cols-2">
          <div>
            <label
              htmlFor="falsification-input"
              className="block font-mono-label text-[10.5px] text-forest"
            >
              02 · Falsification Trigger
            </label>
            <p className="mt-1 text-sm text-ink-muted">
              What concrete evidence in the next two games will force you to
              abandon your current plan?
            </p>
            <input
              id="falsification-input"
              type="text"
              value={falsificationRule}
              onChange={(e) => setFalsificationRule(e.target.value)}
              placeholder='e.g. "Passed twice more down the line → switch to body approach"'
              className="mt-3 w-full border border-ink/18 bg-linen/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-paper focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="comfort-input"
              className="block font-mono-label text-[10.5px] text-forest"
            >
              03 · Comfort vs. Effectiveness
            </label>
            <p className="mt-1 text-sm text-ink-muted">
              Are you hitting your current pattern because it hurts your
              opponent, or because it feels comfortable to you?
            </p>
            <input
              id="comfort-input"
              type="text"
              value={comfortCheck}
              onChange={(e) => setComfortCheck(e.target.value)}
              placeholder='e.g. "Trading crosscourt forehands feeds his rhythm — elevate to BH"'
              className="mt-3 w-full border border-ink/18 bg-linen/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-paper focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
