import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CourtDiagram } from "@/components/CourtDiagram";
import { SourceFolio } from "@/components/SourceFolio";
import { BetweenPointPacer } from "@/components/BetweenPointPacer";
import { ChangeoverCard } from "@/components/ChangeoverCard";
import { MatchDebriefJournal } from "@/components/MatchDebriefJournal";
import { PILLARS, SOURCE_DATA } from "@/data/content";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-linen text-ink">
      <Navbar />

      <main>
        {/* HERO — Architectural Heritage Monograph */}
        <header className="mx-auto max-w-6xl px-6 pb-20 pt-14 sm:px-10 sm:pb-28 sm:pt-20">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-mono-label text-[11px] text-clay">
                  Match Play Learning · Volume I
                </span>
                <span className="text-ink/25">/</span>
                <span className="font-mono-label text-[10.5px] text-ink-muted">
                  First-Principles Field Manual
                </span>
              </div>

              <h1 className="mt-6 font-display text-[3.35rem] font-normal leading-[0.98] tracking-[-0.025em] text-forest sm:text-[4.85rem] lg:text-[5.5rem]">
                The Quiet Space
                <br />
                <span className="italic font-light text-ink">
                  Between Points
                </span>
              </h1>

              <p className="mt-8 max-w-[54ch] text-base leading-[1.78] text-ink-muted sm:text-[1.08rem]">
                Tennis is a sport of rare solitude. Between the strike of the
                ball lies seventy-five percent of the match—an uncoached arena
                where the undisciplined mind runs on autopilot, and the trained
                competitor observes, calibrates, and commands. This monograph
                translates{" "}
                <strong className="font-medium text-ink">metacognition</strong>{" "}
                from first principles into a repeatable competitive discipline.
              </p>

              {/* Editorial Call-to-Actions */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#two-clocks"
                  className="inline-flex items-center gap-2.5 bg-forest px-6 py-3.5 font-mono-label text-[11px] text-linen transition-colors hover:bg-forest-soft"
                >
                  <span>Read the Treatise</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#instruments"
                  className="inline-flex items-center gap-2 border border-ink/25 px-6 py-3.5 font-mono-label text-[11px] text-ink transition-colors hover:border-forest hover:text-forest"
                >
                  <span>Open Court Instruments</span>
                </a>
              </div>

              {/* Monograph Metadata Ledger */}
              <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/14 pt-6 sm:grid-cols-4">
                <div>
                  <dt className="font-mono-label text-[9.5px] text-ink-muted">
                    Discipline
                  </dt>
                  <dd className="mt-1 font-display text-lg font-medium text-ink">
                    Metacognition
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-label text-[9.5px] text-ink-muted">
                    Neural Seat
                  </dt>
                  <dd className="mt-1 font-display text-lg font-medium text-ink">
                    Anterior PFC
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-label text-[9.5px] text-ink-muted">
                    Match Split
                  </dt>
                  <dd className="mt-1 font-display text-lg font-medium tabular-nums text-ink">
                    75% / 25%
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-label text-[9.5px] text-ink-muted">
                    Source Prompt
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={SOURCE_DATA.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-display text-lg font-medium text-clay hover:underline"
                    >
                      <span>{SOURCE_DATA.authorHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Interactive Court Blueprint */}
            <div className="lg:col-span-5">
              <CourtDiagram />
            </div>
          </div>
        </header>

        {/* SECTION I: SOURCE FOLIO */}
        <SourceFolio />

        {/* SECTION II: FIRST PRINCIPLES — THE DUAL-CLOCK PARADOX */}
        <section
          id="two-clocks"
          aria-labelledby="two-clocks-heading"
          className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-label text-[11px] text-clay">
                First Principles · The Tennis Paradox
              </p>
              <h2
                id="two-clocks-heading"
                className="mt-3 font-display text-4xl font-normal leading-[1.06] tracking-tight text-forest sm:text-5xl"
              >
                Two Clocks,
                <br />
                <span className="italic">Two Brain Modes</span>
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="drop-cap text-base leading-[1.82] text-ink/90 sm:text-[1.06rem]">
                Generic self-improvement advice can actively ruin a tennis
                player. When a forehand crosses the net, you have between four
                hundred milliseconds and one second to read spin, arrange your
                feet, and strike. Conscious prefrontal monitoring is far too
                slow for that window—and in motor neuroscience, turning explicit
                self-monitoring onto your strokes mid-swing triggers{" "}
                <em className="font-display text-[1.16rem] text-forest">
                  reinvestment
                </em>
                : the tight arm, the tentative swing, the sudden collapse of an
                otherwise clean ball strike.
              </p>
              <p className="mt-5 text-base leading-[1.82] text-ink-muted sm:text-[1.04rem]">
                Yet tennis is uniquely discrete. Roughly three-quarters of a
                competitive match happens while the ball is dead—during the
                twenty seconds between points and the ninety seconds on
                changeovers. Competitive metacognition is therefore not thinking
                about your thoughts while swinging; it is the mastery of{" "}
                <strong className="font-medium text-ink">
                  toggling cleanly between two distinct cognitive states on cue.
                </strong>
              </p>
            </div>
          </div>

          {/* Two-Column Architectural Comparison Ledger */}
          <div className="mt-16 grid border-y border-ink/18 md:grid-cols-2">
            {/* Clock 01: Live Ball */}
            <article className="border-b border-ink/14 py-10 md:border-r md:border-b-0 md:pr-10">
              <div className="flex items-baseline justify-between">
                <span className="font-mono-label text-[10.5px] text-clay">
                  Clock 01 · Live Ball
                </span>
                <span className="font-mono text-xs tabular-nums text-ink-muted">
                  0.4 – 1.0 sec · ~25% of match
                </span>
              </div>
              <h3 className="mt-3 font-display text-3xl font-normal text-ink">
                Metacognition <span className="italic text-clay">OFF</span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Once the ball toss rises or your opponent initiates their swing,
                the inner commentator must go silent. Execution belongs to
                trained perception-action autopilot and an external attentional
                anchor.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-ink/10 pt-5 text-sm text-ink">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-[11px] text-clay">01</span>
                  <span>External focus only: ball seam, trajectory, target window.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-[11px] text-clay">02</span>
                  <span>Zero mechanical checklists or mid-rally self-critique.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-[11px] text-clay">03</span>
                  <span>Trust the motor pattern you calibrated in practice.</span>
                </li>
              </ul>
            </article>

            {/* Clock 02: Between Points */}
            <article className="py-10 md:pl-10">
              <div className="flex items-baseline justify-between">
                <span className="font-mono-label text-[10.5px] text-forest">
                  Clock 02 · Between Points &amp; Changeovers
                </span>
                <span className="font-mono text-xs tabular-nums text-ink-muted">
                  20s / 90s · ~75% of match
                </span>
              </div>
              <h3 className="mt-3 font-display text-3xl font-normal text-ink">
                Metacognition <span className="italic text-forest">ON</span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                The instant the point concludes, you step into the metacognitive
                sanctuary behind the baseline. Here the anterior prefrontal
                cortex earns its keep—observing emotion, classifying truth, and
                adjusting tactics before the next point begins.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-ink/10 pt-5 text-sm text-ink">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-[11px] text-forest">01</span>
                  <span>Notice internal state neutrally before impulse takes over.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-[11px] text-forest">02</span>
                  <span>Separate objective error taxonomy from emotional stories.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-[11px] text-forest">03</span>
                  <span>Commit to one clear tactical play, then release to play.</span>
                </li>
              </ul>
            </article>
          </div>

          {/* Minimalist Point-Cycle Cadence Bar */}
          <div className="mt-10 border border-ink/14 bg-paper p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-label text-[10px] text-ink-muted">
                Plate II · Single Point Cognitive Cycle (~25 Seconds)
              </span>
              <span className="font-mono text-[10.5px] text-forest">
                Switch cleanly. Never bleed analysis into the strike.
              </span>
            </div>

            <div className="mt-4 grid grid-cols-12 gap-1.5">
              <div className="col-span-12 bg-clay px-3 py-3 text-linen sm:col-span-3">
                <p className="font-mono text-[10px] opacity-80">0–5s</p>
                <p className="mt-0.5 font-display text-lg">Live Rally</p>
                <p className="font-mono-label text-[9px] opacity-85">
                  Autopilot · OFF
                </p>
              </div>
              <div className="col-span-6 bg-forest px-3 py-3 text-linen sm:col-span-2">
                <p className="font-mono text-[10px] text-brass">5–10s</p>
                <p className="mt-0.5 font-display text-lg">Interrupt</p>
                <p className="font-mono-label text-[9px] text-linen/75">
                  Monitor
                </p>
              </div>
              <div className="col-span-6 bg-forest-soft px-3 py-3 text-linen sm:col-span-2">
                <p className="font-mono text-[10px] text-brass">10–15s</p>
                <p className="mt-0.5 font-display text-lg">Diagnose</p>
                <p className="font-mono-label text-[9px] text-linen/75">
                  Classify
                </p>
              </div>
              <div className="col-span-6 bg-forest px-3 py-3 text-linen sm:col-span-2">
                <p className="font-mono text-[10px] text-brass">15–20s</p>
                <p className="mt-0.5 font-display text-lg">Commit</p>
                <p className="font-mono-label text-[9px] text-linen/75">
                  Regulate
                </p>
              </div>
              <div className="col-span-6 border border-clay/45 bg-linen px-3 py-3 text-ink sm:col-span-3">
                <p className="font-mono text-[10px] text-clay">20–25s</p>
                <p className="mt-0.5 font-display text-lg">Release</p>
                <p className="font-mono-label text-[9px] text-clay">
                  External Cue → Play
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION III: THE FOUR PILLARS OF COMPETITIVE TRAINING */}
        <section
          id="pillars"
          aria-labelledby="pillars-heading"
          className="border-t border-ink/14 bg-linen-deep/45"
        >
          <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
            <div className="max-w-2xl">
              <p className="font-mono-label text-[11px] text-clay">
                The Training Architecture · Four Pillars
              </p>
              <h2
                id="pillars-heading"
                className="mt-3 font-display text-4xl font-normal tracking-tight text-forest sm:text-5xl"
              >
                How to Build It{" "}
                <span className="italic">on the Practice Court</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                You cannot summon composure in a deciding tiebreak if you have
                only rehearsed strokes and never rehearsed self-monitoring. Each
                pillar below translates a core principle of metacognition into
                measurable court work.
              </p>
            </div>

            <div className="mt-16 divide-y divide-ink/15 border-t border-ink/15">
              {PILLARS.map((pillar) => (
                <article
                  key={pillar.slug}
                  id={pillar.slug}
                  className="grid gap-10 py-16 lg:grid-cols-12"
                >
                  {/* Left Editorial Margin Rail */}
                  <div className="lg:col-span-4">
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-6xl font-light leading-none text-forest/85 sm:text-7xl">
                        {pillar.numeral}
                      </span>
                      <span className="font-mono-label text-[10px] text-clay">
                        {pillar.eyebrow}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-normal leading-tight text-ink sm:text-[2.15rem]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 font-display text-lg italic text-ink-muted">
                      {pillar.subtitle}
                    </p>

                    <blockquote className="mt-6 border-l border-clay/55 pl-4 font-display text-[1.06rem] italic leading-relaxed text-ink/80">
                      {pillar.sourceEcho}
                    </blockquote>
                  </div>

                  {/* Right Protocol Body */}
                  <div className="lg:col-span-8">
                    <p className="text-base leading-[1.8] text-ink/90">
                      {pillar.firstPrinciple}
                    </p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-1">
                      {pillar.protocols.map((protocol) => (
                        <div
                          key={protocol.name}
                          className="border border-ink/12 bg-paper p-5 sm:p-6 transition-colors hover:border-forest/35"
                        >
                          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                            <h4 className="font-display text-2xl font-medium text-forest">
                              {protocol.name}
                            </h4>
                            <span className="font-mono text-[10.5px] text-clay">
                              {protocol.metric}
                            </span>
                          </div>
                          <p className="mt-2.5 text-sm leading-[1.75] text-ink-muted">
                            {protocol.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION IV: INTERACTIVE COURTROOM INSTRUMENTS */}
        <section
          id="instruments"
          aria-labelledby="instruments-heading"
          className="border-t border-ink/14 bg-linen"
        >
          <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
            <div className="flex flex-col justify-between gap-6 border-b border-ink/14 pb-10 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono-label text-[11px] text-clay">
                  Applied Field Instruments · Interactive Companion
                </p>
                <h2
                  id="instruments-heading"
                  className="mt-3 font-display text-4xl font-normal tracking-tight text-forest sm:text-5xl"
                >
                  From Theory to{" "}
                  <span className="italic">Courtside Habit</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
                Use these three instruments directly on your phone courtside,
                between sets, or within two hours of leaving the court.
              </p>
            </div>

            <div className="mt-12 space-y-12">
              <BetweenPointPacer />
              <ChangeoverCard />
              <MatchDebriefJournal />
            </div>
          </div>
        </section>
      </main>

      {/* HERITAGE COLOPHON FOOTER */}
      <footer className="border-t border-ink/15 bg-forest text-linen">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="font-mono-label text-[10px] text-brass">
                Match Play Learning · Monograph No. 01
              </p>
              <p className="mt-3 font-display text-3xl italic font-light text-linen sm:text-4xl">
                &ldquo;Compete with clarity. Observe between points; trust the
                strike in play.&rdquo;
              </p>
            </div>

            <div className="space-y-2 md:col-span-5 md:text-right">
              <p className="font-mono-label text-[10px] text-linen/70">
                Primary Source Attribution
              </p>
              <p className="text-sm text-linen/85">
                Metacognition thesis &amp; excerpts quoted from{" "}
                <a
                  href={SOURCE_DATA.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brass underline decoration-brass/50 underline-offset-4 hover:decoration-brass"
                >
                  {SOURCE_DATA.authorHandle}
                </a>
                .
              </p>
              <p className="font-mono text-[11px] text-linen/50">
                Typeset in Cormorant Garamond, DM Sans &amp; JetBrains Mono
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
