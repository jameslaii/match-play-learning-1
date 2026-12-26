"use client";

import { useState } from "react";

type ClockMode = "between" | "live";

export function CourtDiagram() {
  const [mode, setMode] = useState<ClockMode>("between");

  return (
    <div className="relative border border-ink/14 bg-paper p-5 sm:p-7">
      {/* Architectural corner ticks */}
      <span className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-forest" />
      <span className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-forest" />
      <span className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-forest" />
      <span className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-forest" />

      <div className="mb-4 flex items-center justify-between gap-2 border-b border-ink/10 pb-3">
        <div>
          <p className="font-mono-label text-[10px] text-ink-muted">
            Plate I · Spatial Architecture
          </p>
          <p className="font-display text-lg font-medium text-forest">
            Where the Mind Switches Modes
          </p>
        </div>

        <div
          className="inline-flex border border-ink/15 bg-linen p-0.5"
          role="tablist"
          aria-label="Court clock mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "between"}
            onClick={() => setMode("between")}
            className={`font-mono-label px-2.5 py-1 text-[9.5px] transition-colors cursor-pointer ${
              mode === "between"
                ? "bg-forest text-linen"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Between (75%)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "live"}
            onClick={() => setMode("live")}
            className={`font-mono-label px-2.5 py-1 text-[9.5px] transition-colors cursor-pointer ${
              mode === "live"
                ? "bg-clay text-linen"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Live Ball (25%)
          </button>
        </div>
      </div>

      {/* Planimetric Championship Court Blueprint */}
      <div className="relative mx-auto w-full max-w-[340px]">
        <svg
          viewBox="0 0 320 430"
          className="h-auto w-full"
          role="img"
          aria-label="Tennis court diagram illustrating between-point metacognition zone versus live-ball autopilot arena"
        >
          {/* Outer Court Apron */}
          <rect
            x="10"
            y="10"
            width="300"
            height="410"
            fill="#122B1F"
            rx="2"
          />

          {/* Subtle Back-Fence Sanctuary Highlight (Between Points) */}
          <rect
            x="10"
            y="346"
            width="300"
            height="74"
            fill={mode === "between" ? "#C4A874" : "#122B1F"}
            fillOpacity={mode === "between" ? "0.22" : "0"}
            className="transition-all duration-500"
          />
          <rect
            x="10"
            y="10"
            width="300"
            height="64"
            fill={mode === "between" ? "#C4A874" : "#122B1F"}
            fillOpacity={mode === "between" ? "0.1" : "0"}
            className="transition-all duration-500"
          />

          {/* Live Playing Surface Highlight */}
          <rect
            x="56"
            y="74"
            width="208"
            height="272"
            fill={mode === "live" ? "#A65134" : "#1B3B2B"}
            fillOpacity={mode === "live" ? "0.42" : "0.72"}
            className="transition-all duration-500"
          />

          {/* Doubles Sidelines & Baselines */}
          <rect
            x="56"
            y="74"
            width="208"
            height="272"
            fill="none"
            stroke="#F6F3EC"
            strokeWidth="1.6"
            strokeOpacity="0.92"
          />

          {/* Singles Sidelines */}
          <line
            x1="82"
            y1="74"
            x2="82"
            y2="346"
            stroke="#F6F3EC"
            strokeWidth="1.2"
            strokeOpacity="0.82"
          />
          <line
            x1="238"
            y1="74"
            x2="238"
            y2="346"
            stroke="#F6F3EC"
            strokeWidth="1.2"
            strokeOpacity="0.82"
          />

          {/* Service Lines */}
          <line
            x1="82"
            y1="146"
            x2="238"
            y2="146"
            stroke="#F6F3EC"
            strokeWidth="1.2"
            strokeOpacity="0.82"
          />
          <line
            x1="82"
            y1="274"
            x2="238"
            y2="274"
            stroke="#F6F3EC"
            strokeWidth="1.2"
            strokeOpacity="0.82"
          />

          {/* Center Service Line */}
          <line
            x1="160"
            y1="146"
            x2="160"
            y2="274"
            stroke="#F6F3EC"
            strokeWidth="1.2"
            strokeOpacity="0.82"
          />

          {/* Center Marks */}
          <line
            x1="160"
            y1="74"
            x2="160"
            y2="82"
            stroke="#F6F3EC"
            strokeWidth="1.4"
          />
          <line
            x1="160"
            y1="338"
            x2="160"
            y2="346"
            stroke="#F6F3EC"
            strokeWidth="1.4"
          />

          {/* Net Cord */}
          <line
            x1="44"
            y1="210"
            x2="276"
            y2="210"
            stroke="#C4A874"
            strokeWidth="2"
            strokeDasharray="3 2"
          />
          <circle cx="44" cy="210" r="3" fill="#C4A874" />
          <circle cx="276" cy="210" r="3" fill="#C4A874" />

          {/* Live-Ball Trajectory Arc when Live mode is active */}
          <path
            d="M 118 330 Q 168 210 214 118"
            fill="none"
            stroke="#F6F3EC"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            strokeOpacity={mode === "live" ? "0.95" : "0.22"}
            className="transition-opacity duration-500"
          />
          <circle
            cx="214"
            cy="118"
            r={mode === "live" ? "5" : "3"}
            fill="#C4A874"
            fillOpacity={mode === "live" ? "1" : "0.35"}
            className={mode === "live" ? "animate-court-pulse" : ""}
          />

          {/* Player Reset Position Marker (Back Fence Sanctuary) */}
          <circle
            cx="160"
            cy="376"
            r={mode === "between" ? "13" : "7"}
            fill="none"
            stroke="#C4A874"
            strokeWidth="1.2"
            strokeOpacity={mode === "between" ? "0.9" : "0.25"}
            className={mode === "between" ? "animate-court-pulse" : ""}
          />
          <circle
            cx="160"
            cy="376"
            r="4.5"
            fill={mode === "between" ? "#C4A874" : "#F6F3EC"}
            fillOpacity={mode === "between" ? "1" : "0.4"}
          />

          {/* Diagram Labels */}
          <text
            x="160"
            y="46"
            textAnchor="middle"
            fill="#C4A874"
            fontSize="8.5"
            letterSpacing="2.2"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            OPPONENT PATTERNS
          </text>

          <text
            x="160"
            y="198"
            textAnchor="middle"
            fill="#F6F3EC"
            fillOpacity={mode === "live" ? "0.95" : "0.5"}
            fontSize="8.5"
            letterSpacing="2"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            LIVE ARENA · 0.4–1.0s · AUTOPILOT
          </text>

          <text
            x="160"
            y="404"
            textAnchor="middle"
            fill={mode === "between" ? "#F6F3EC" : "#C4A874"}
            fillOpacity={mode === "between" ? "0.98" : "0.55"}
            fontSize="8.5"
            letterSpacing="2"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            RESET SANCTUARY · 20s · METACOGNITION ON
          </text>
        </svg>
      </div>

      {/* Mode Explanation Caption */}
      <div className="mt-4 border-t border-ink/10 pt-3.5 text-sm leading-relaxed text-ink-muted">
        {mode === "between" ? (
          <p>
            <strong className="font-medium text-forest">
              Between Points (75% of match time):
            </strong>{" "}
            Step behind the baseline. Turn{" "}
            <span className="text-forest font-medium">Metacognition ON</span> to
            notice emotion, classify the error neutrally, and commit to one
            tactical cue.
          </p>
        ) : (
          <p>
            <strong className="font-medium text-clay">
              Live Ball (25% of match time):
            </strong>{" "}
            Once the toss rises or the opponent strikes, switch{" "}
            <span className="text-clay font-medium">Metacognition OFF</span>.
            Trust trained perception-action autopilot and an external target.
          </p>
        )}
      </div>
    </div>
  );
}
