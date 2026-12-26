"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Minus, Plus, RotateCcw } from "lucide-react";

const STORAGE_KEY = "mpl1-match-debrief-v1";

interface DebriefState {
  opponent: string;
  score: string;
  matrix: {
    goodGood: number;
    goodBad: number;
    badGood: number;
    badBad: number;
  };
  caughtSpiral: string;
  missedAutopilot: string;
  disprovedBelief: string;
}

const DEFAULT_STATE: DebriefState = {
  opponent: "",
  score: "",
  matrix: {
    goodGood: 0,
    goodBad: 0,
    badGood: 0,
    badBad: 0,
  },
  caughtSpiral: "",
  missedAutopilot: "",
  disprovedBelief: "",
};

const QUADRANTS = [
  {
    key: "goodGood" as const,
    title: "Good Decision · Good Execution",
    tag: "Gold Standard",
    guidance: "Bank this pattern. This is your repeatable match identity.",
    accent: "border-forest/35 bg-forest/[0.04]",
    tagColor: "text-forest",
  },
  {
    key: "goodBad" as const,
    title: "Good Decision · Bad Execution",
    tag: "Protect the Tactic",
    guidance:
      "Do not abandon the right play just because you missed it. Rep the execution in practice.",
    accent: "border-ink/18 bg-linen/55",
    tagColor: "text-ink-muted",
  },
  {
    key: "badGood" as const,
    title: "Bad Decision · Good Execution",
    tag: "Dangerous Bailout Trap",
    guidance:
      "Lucky winners quietly poison match IQ. Never mistake a low-percentage bailout for sound strategy.",
    accent: "border-clay/45 bg-clay/[0.06]",
    tagColor: "text-clay",
  },
  {
    key: "badBad" as const,
    title: "Bad Decision · Bad Execution",
    tag: "Fix Decision Rule First",
    guidance:
      "Do not drill stroke mechanics yet. Fix the shot-selection trigger that led you here.",
    accent: "border-ink/18 bg-linen/55",
    tagColor: "text-ink-muted",
  },
];

export function MatchDebriefJournal() {
  const [state, setState] = useState<DebriefState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setState({ ...DEFAULT_STATE, ...JSON.parse(saved) });
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state, hydrated]);

  const adjustQuadrant = (
    key: keyof DebriefState["matrix"],
    delta: number
  ) => {
    setState((prev) => ({
      ...prev,
      matrix: {
        ...prev.matrix,
        [key]: Math.max(0, prev.matrix[key] + delta),
      },
    }));
  };

  const handleReset = () => {
    setState(DEFAULT_STATE);
  };

  const handleCopyMarkdown = async () => {
    const md = [
      `# Match Debrief — ${state.opponent || "Practice Match"}${state.score ? ` (${state.score})` : ""}`,
      "",
      "## Decision Quality × Execution Quality",
      `- **Good Decision / Good Execution:** ${state.matrix.goodGood}`,
      `- **Good Decision / Bad Execution (Protect Tactic):** ${state.matrix.goodBad}`,
      `- **Bad Decision / Good Execution (Bailout Trap):** ${state.matrix.badGood}`,
      `- **Bad Decision / Bad Execution (Fix Decision Rule):** ${state.matrix.badBad}`,
      "",
      "## The Three Metacognitive Reps",
      `1. **Caught Spiral & Reset:** ${state.caughtSpiral || "—"}`,
      `2. **Missed Autopilot & Earliest Physical Tell:** ${state.missedAutopilot || "—"}`,
      `3. **Mid-Match Belief Disproved by Reality:** ${state.disprovedBelief || "—"}`,
      "",
      "_Logged via Match Play Learning 1 (Metacognition Framework)_",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="border border-ink/14 bg-paper p-6 sm:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-label text-[10px] text-clay">
            Instrument 03 · 10-Minute Post-Match Ledger
          </p>
          <h3 className="mt-2 font-display text-3xl font-normal text-forest sm:text-4xl">
            Decision × Execution Debrief Journal
          </h3>
        </div>

        <div className="no-print flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="inline-flex items-center gap-1.5 bg-forest px-4 py-2 font-mono-label text-[10px] text-linen transition-colors hover:bg-forest-soft cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied Markdown</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Export Markdown</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Clear journal"
            className="inline-flex items-center border border-ink/20 p-2 text-ink-muted transition-colors hover:border-ink hover:text-ink cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Match Header Metadata */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="debrief-opponent"
            className="block font-mono-label text-[10px] text-ink-muted"
          >
            Opponent / Session
          </label>
          <input
            id="debrief-opponent"
            type="text"
            value={state.opponent}
            onChange={(e) =>
              setState((prev) => ({ ...prev, opponent: e.target.value }))
            }
            placeholder="e.g. Tournament QF vs. Left-handed counterpuncher"
            className="mt-1.5 w-full border-b border-ink/20 bg-transparent py-2 text-sm text-ink placeholder:text-ink-muted/55 focus:border-forest focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="debrief-score"
            className="block font-mono-label text-[10px] text-ink-muted"
          >
            Scoreline &amp; Surface
          </label>
          <input
            id="debrief-score"
            type="text"
            value={state.score}
            onChange={(e) =>
              setState((prev) => ({ ...prev, score: e.target.value }))
            }
            placeholder="e.g. 6–4, 4–6, 10–8 · Outdoor Hard"
            className="mt-1.5 w-full border-b border-ink/20 bg-transparent py-2 text-sm text-ink placeholder:text-ink-muted/55 focus:border-forest focus:outline-none"
          />
        </div>
      </div>

      {/* 2x2 Matrix */}
      <div className="mt-8">
        <p className="font-mono-label text-[10.5px] text-forest">
          Part A · Separate Decision Quality from Execution Quality (Key Points)
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {QUADRANTS.map((q) => (
            <div key={q.key} className={`border p-5 ${q.accent}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className={`font-mono-label text-[9.5px] ${q.tagColor}`}>
                    {q.tag}
                  </span>
                  <h4 className="mt-1 font-display text-xl font-medium text-ink">
                    {q.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Decrease ${q.title}`}
                    onClick={() => adjustQuadrant(q.key, -1)}
                    className="flex h-7 w-7 items-center justify-center border border-ink/20 bg-paper text-ink-muted hover:border-ink hover:text-ink cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center font-display text-2xl font-medium tabular-nums text-ink">
                    {state.matrix[q.key]}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${q.title}`}
                    onClick={() => adjustQuadrant(q.key, 1)}
                    className="flex h-7 w-7 items-center justify-center border border-ink/20 bg-paper text-ink hover:border-forest hover:bg-forest hover:text-linen cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                {q.guidance}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Written Metacognitive Reps */}
      <div className="mt-10 border-t border-ink/10 pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono-label text-[10.5px] text-forest">
            Part B · The Three Written Metacognitive Reps
          </p>
          <span className="font-mono text-[10.5px] text-ink-muted">
            Auto-saved locally in this browser
          </span>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <label
              htmlFor="rep-1"
              className="block font-display text-lg font-medium text-ink"
            >
              1. One moment I caught an emotional or autopilot spiral early and reset
            </label>
            <textarea
              id="rep-1"
              rows={2}
              value={state.caughtSpiral}
              onChange={(e) =>
                setState((prev) => ({ ...prev, caughtSpiral: e.target.value }))
              }
              placeholder="What cue alerted you, and what exact reset did you run?"
              className="mt-2 w-full border border-ink/16 bg-linen/45 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/55 focus:border-forest focus:bg-paper focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="rep-2"
              className="block font-display text-lg font-medium text-ink"
            >
              2. One stretch I stayed on autopilot too long — and the earliest physical tell I missed
            </label>
            <textarea
              id="rep-2"
              rows={2}
              value={state.missedAutopilot}
              onChange={(e) =>
                setState((prev) => ({
                  ...prev,
                  missedAutopilot: e.target.value,
                }))
              }
              placeholder="e.g. Walking faster between points, head dropping after first miss, skipping split-step..."
              className="mt-2 w-full border border-ink/16 bg-linen/45 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/55 focus:border-forest focus:bg-paper focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="rep-3"
              className="block font-display text-lg font-medium text-ink"
            >
              3. One belief I held mid-match that actual stats or video disproved
            </label>
            <textarea
              id="rep-3"
              rows={2}
              value={state.disprovedBelief}
              onChange={(e) =>
                setState((prev) => ({
                  ...prev,
                  disprovedBelief: e.target.value,
                }))
              }
              placeholder='e.g. "Felt like my backhand broke down, but 7 of 9 errors were actually rushed second-serve returns."'
              className="mt-2 w-full border border-ink/16 bg-linen/45 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/55 focus:border-forest focus:bg-paper focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
