"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { PACER_STAGES } from "@/data/content";

const TOTAL_SECONDS = 20;

export function BetweenPointPacer() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        const next = +(prev + 0.1).toFixed(1);
        if (next >= TOTAL_SECONDS) {
          setRunning(false);
          return TOTAL_SECONDS;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [running]);

  const remaining = Math.max(0, TOTAL_SECONDS - elapsed);
  const activeStageIndex = Math.min(
    PACER_STAGES.length - 1,
    Math.floor(elapsed / 5)
  );
  const activeStage = PACER_STAGES[activeStageIndex];
  const isAutopilotPhase = activeStageIndex === 3;

  // SVG Ring Geometry
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const progressFraction = elapsed / TOTAL_SECONDS;
  const strokeDashoffset = circumference * (1 - progressFraction);

  const handleToggle = () => {
    if (elapsed >= TOTAL_SECONDS) {
      setElapsed(0);
      setRunning(true);
    } else {
      setRunning((r) => !r);
    }
  };

  const handleReset = () => {
    setRunning(false);
    setElapsed(0);
  };

  const jumpToStage = (idx: number) => {
    setRunning(false);
    setElapsed(idx * 5);
  };

  return (
    <div className="border border-ink/14 bg-paper p-6 sm:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-label text-[10px] text-clay">
            Instrument 01 · Off-Court Cadence Rehearsal
          </p>
          <h3 className="mt-2 font-display text-3xl font-normal text-forest sm:text-4xl">
            The 20-Second Reset Chronograph
          </h3>
        </div>
        <p className="max-w-sm text-sm text-ink-muted">
          Rehearse the exact four-stage rhythm between points until switching
          from monitoring to autopilot feels natural under pressure.
        </p>
      </div>

      <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
        {/* Analog-Inspired Chronometer Dial */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="relative flex h-56 w-56 items-center justify-center">
            <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
              {/* Outer hairline dial */}
              <circle
                cx="100"
                cy="100"
                r="94"
                fill="none"
                stroke="rgba(21,34,27,0.09)"
                strokeWidth="1"
              />
              {/* Track */}
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="rgba(21,34,27,0.12)"
                strokeWidth="4"
              />
              {/* Quadrant Tick Marks (every 5s) */}
              {[0, 90, 180, 270].map((deg) => (
                <line
                  key={deg}
                  x1="100"
                  y1="8"
                  x2="100"
                  y2="16"
                  stroke="rgba(21,34,27,0.35)"
                  strokeWidth="1.5"
                  transform={`rotate(${deg} 100 100)`}
                />
              ))}
              {/* Active Progress Arc */}
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke={isAutopilotPhase ? "#A65134" : "#122B1F"}
                strokeWidth="4.5"
                strokeLinecap="butt"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-[stroke-dashoffset,stroke] duration-150"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span
                className={`font-mono-label text-[9.5px] ${
                  isAutopilotPhase ? "text-clay" : "text-forest"
                }`}
              >
                {activeStage.mode}
              </span>
              <span className="mt-1 font-display text-5xl font-medium tabular-nums text-ink">
                {remaining.toFixed(1)}
                <span className="text-xl text-ink-muted">s</span>
              </span>
              <span className="mt-1 font-mono text-[10px] text-ink-muted">
                Stage {activeStage.index} of 04
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggle}
              className="inline-flex items-center gap-2 bg-forest px-5 py-2.5 font-mono-label text-[10.5px] text-linen transition-colors hover:bg-forest-soft cursor-pointer"
            >
              {running ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>{elapsed >= TOTAL_SECONDS ? "Run Again" : "Start Reset"}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 border border-ink/20 px-4 py-2.5 font-mono-label text-[10.5px] text-ink-muted transition-colors hover:border-ink hover:text-ink cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Four Interactive Stage Ledgers */}
        <div className="space-y-3 lg:col-span-7">
          {PACER_STAGES.map((stage, idx) => {
            const isActive = idx === activeStageIndex;
            const isCompleted = elapsed >= stage.endSec;
            const isRelease = idx === 3;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => jumpToStage(idx)}
                className={`w-full text-left border p-4 transition-all cursor-pointer ${
                  isActive
                    ? isRelease
                      ? "border-clay bg-clay/[0.05]"
                      : "border-forest bg-forest/[0.04]"
                    : "border-ink/12 bg-linen/45 hover:border-ink/28"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive
                          ? isRelease
                            ? "text-clay font-medium"
                            : "text-forest font-medium"
                          : "text-ink-muted"
                      }`}
                    >
                      {stage.index}
                    </span>
                    <span className="font-display text-xl font-medium text-ink">
                      {stage.label}
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] tabular-nums text-ink-muted">
                    {stage.startSec}–{stage.endSec}s
                    {isCompleted ? " · ✓" : ""}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {stage.cue}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {stage.prompts.map((chip) => (
                    <span
                      key={chip}
                      className={`font-mono text-[10px] px-2 py-0.5 border ${
                        isActive
                          ? isRelease
                            ? "border-clay/35 text-clay bg-paper"
                            : "border-forest/30 text-forest bg-paper"
                          : "border-ink/12 text-ink-muted bg-paper/70"
                      }`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
