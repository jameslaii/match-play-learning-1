export const SOURCE_DATA = {
  authorHandle: "@alexeixbt",
  authorName: "Alexei",
  postUrl: "https://x.com/alexeixbt/status/2136479110209716536",
  articleUrl: "https://x.com/i/article/2088918713151950848",
  articleTitle:
    "Metacognition: What Happens When You Start Thinking About Your Thinking?",
  date: "December 25, 2026",
  companionDate: "August 16, 2026",
  neuroscienceAnchor: "Anterior Prefrontal Cortex · John Flavell (1979)",
  featuredQuotes: [
    {
      quote:
        "This form of intelligence is called metacognition, which is essentially your ability to think about your own thinking… being more intentional about the way you feel, think and behave rather than living in autopilot.",
      context: "From the primary X post by @alexeixbt",
    },
    {
      quote:
        "The space between feeling angry and acting angry is a metacognitive space. People who handle their emotions well haven't necessarily learned to feel less. They've built a slightly longer gap between the feeling and the reaction.",
      context: "From the companion essay by @alexeixbt",
    },
    {
      quote:
        "Metacognition doesn't necessarily make you smarter. It makes you much, much harder to fool, including by yourself.",
      context: "Closing thesis of the companion essay",
    },
  ],
  excerpts: [
    {
      heading: "On the Anterior Prefrontal Cortex & Autopilot",
      body: "Research links this capacity to the anterior prefrontal cortex—the region responsible for evaluating and monitoring your own thoughts and decisions. Without it, raw intelligence merely lets you repeat the same unexamined patterns while blaming external circumstances.",
    },
    {
      heading: "Two Moves: Monitoring & Control",
      body: "Strip away the academic language and metacognition comes down to two moves. First, monitoring: the internal fact-checker asking whether you truly understand something or merely find it familiar. Second, control (regulation): acting on what you notice—switching a broken method or pausing before reacting out of frustration.",
    },
    {
      heading: "The Illusion of Competence",
      body: "Familiarity feels like mastery, yet they are not the same. Active recall, self-testing, and calibrating your confidence against real results expose what comfortable repetition conceals.",
    },
    {
      heading: "Why Honest Feedback Loops Matter",
      body: "Brains are built for speed, not constant self-audit. Experience only sharpens metacognition in environments that deliver honest feedback—without correction, repetition reinforces whatever pattern was already there, right or wrong.",
    },
    {
      heading: "The Three Daily Audit Questions",
      body: "1. How confident am I in this really—does that feeling survive an actual check? 2. What would change my mind, and have I honestly looked for that evidence? 3. Am I doing this because it works, or because it is familiar and comfortable?",
    },
  ],
} as const;

export interface Pillar {
  numeral: string;
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  firstPrinciple: string;
  sourceEcho: string;
  protocols: {
    name: string;
    detail: string;
    metric: string;
  }[];
}

export const PILLARS: Pillar[] = [
  {
    numeral: "I",
    slug: "calibration",
    eyebrow: "Practice Design · Calibration",
    title: "Kill the Illusion of Competence",
    subtitle: "Trade rhythmic familiarity for stress-tested truth.",
    firstPrinciple:
      "Cooperative baseline rallying and basket feeding are the tennis equivalent of rereading a textbook. They feel fluid, so your brain mistakes rhythm for match-ready skill—until scoreboard tension reveals the gap.",
    sourceEcho:
      "“Familiarity feels like mastery, but it isn't the same thing… people who calibrate their confidence against real results learn dramatically faster.”",
    protocols: [
      {
        name: "Predict-Then-Test Drills",
        detail:
          "Before any pressure drill or practice set, state a falsifiable number aloud or in your notebook—for example, hitting 7 of 10 second serves deep to the backhand starting at 30–40. Compare your felt confidence against the real count.",
        metric: "Calibration Error = |Predicted % − Actual %|",
      },
      {
        name: "Video-vs.-Feel Audits",
        detail:
          "Record a practice set. Before watching a single clip back, write down why you believe you lost points. Then review the tape. Most players discover their internal narrative is wrong—they were standing too close to the baseline or rushing their recovery rather than 'missing forehands.'",
        metric: "1 filmed set / week · Audit before watching",
      },
      {
        name: "Retrieval Under Score Stress",
        detail:
          "Replace blocked repetition (twenty identical crosscourt balls) with randomized, consequence-bearing constraints: every game begins at 30–30, or points only count when executed with a declared tactical pattern.",
        metric: "≥ 50% of court time in score-bearing drills",
      },
    ],
  },
  {
    numeral: "II",
    slug: "between-point-loop",
    eyebrow: "Micro-Regulation · The 20-Second Architecture",
    title: "Engineer the Between-Point Loop",
    subtitle: "Build the deliberate gap between stimulus and reaction.",
    firstPrinciple:
      "Without a rehearsed structure in the 20–25 seconds between points, the nervous system defaults to autopilot: rushing after errors, blaming wind or strings, or swinging harder out of frustration. The reset routine turns that dead time into a metacognitive instrument.",
    sourceEcho:
      "“The space between feeling angry and acting angry is a metacognitive space… trained by noticing the feeling happening instead of getting swallowed by it.”",
    protocols: [
      {
        name: "Stage 1 · Interrupt & Notice (3–5s)",
        detail:
          "Trigger a physical pattern-break immediately after the point ends: shift the racket to your non-dominant hand, walk calmly toward the back fence, take one extended exhale, and label your state in two neutral words ('rushing,' 'tight,' 'passive').",
        metric: "Affect labeling dampens amygdala hijack",
      },
      {
        name: "Stage 2 · Diagnose, Don't Judge (5s)",
        detail:
          "Classify the last point objectively into one of four buckets: Tactical (shot choice), Positioning (late split-step/spacing), Technical (contact point), or Attentional (rushed/distracted). Never collapse everything into 'I'm playing terribly.'",
        metric: "4-Bucket Error Taxonomy",
      },
      {
        name: "Stage 3 · Commit & Stage 4 · Release (10s)",
        detail:
          "Select one simple tactical intention for the upcoming point ('heavy shape to backhand until short'). Then step to the line, narrow focus onto an external cue—toss spot, target window, opponent's racket face—and turn conscious monitoring completely OFF.",
        metric: "Keep a Process Score alongside the match score",
      },
    ],
  },
  {
    numeral: "III",
    slug: "tactical-adaptation",
    eyebrow: "Match Craft · Falsification",
    title: "Master Mid-Match Tactical Adaptation",
    subtitle: "Override comfort habits when the evidence turns.",
    firstPrinciple:
      "Under stress, the brain pattern-matches against yesterday's opponent and clings to comfortable patterns. True match intelligence is noticing when a shot or strategy has stopped hurting your opponent—and pivoting before the set slips away.",
    sourceEcho:
      "“Most people's instinct when something isn't working is to do more of it, louder, longer, with more frustration. Metacognition asks first: is the method the actual problem?”",
    protocols: [
      {
        name: "The 90-Second Changeover Card",
        detail:
          "Keep three blunt questions on a linen card in your bag: (1) Reality check—how am I actually losing points in the last two games? (2) Falsification trigger—what exact evidence will force a plan change? (3) Comfort vs. Effectiveness—does this pattern hurt them, or merely feel familiar to me?",
        metric: "Run every odd-game changeover",
      },
      {
        name: "Pre-Committed Pivot Rules",
        detail:
          "Decide your falsification threshold in advance so ego cannot negotiate mid-game: 'If I get passed twice more approaching down the line, I switch immediately to deep body approaches.'",
        metric: "Rule of 3 failed reps → Mandatory pattern switch",
      },
      {
        name: "Forced-Adaptation Sparring",
        detail:
          "Instruct a practice partner to secretly change their game plan every two games—moonballing, chipping and charging, targeting one wing exclusively. Your sole objective is to detect the shift unprompted and articulate your counter-tactic at the bench.",
        metric: "Detect shift within ≤ 4 points",
      },
    ],
  },
  {
    numeral: "IV",
    slug: "off-court-loop",
    eyebrow: "Compounding · Written Ground Truth",
    title: "Close the Loop Off-Court",
    subtitle: "Write to inspect the mind; measure to stay honest.",
    firstPrinciple:
      "Post-match memory is distorted by outcome bias: winning hides reckless shot selection, while losing makes sound tactics feel broken. Writing externalizes thought patterns so they can be examined alongside objective numbers.",
    sourceEcho:
      "“I personally like to do this by writing, because it helps me focus better on what I'm thinking… without honest feedback, experience alone makes people more overconfident.”",
    protocols: [
      {
        name: "Decision Quality × Execution Quality (2×2)",
        detail:
          "Within two hours of play, classify pivotal points into four quadrants. Protect 'Good Decision / Bad Execution' patterns from premature abandonment, and relentlessly flag 'Bad Decision / Good Execution'—the lucky bailouts that quietly poison match IQ.",
        metric: "10-minute debrief within 2 hours of match",
      },
      {
        name: "The Three Metacognitive Reps",
        detail:
          "Log three exact moments after every match: (1) One spiral you caught early and reset; (2) One autopilot stretch you missed—and the earliest physical tell (faster walk, dropped chin, skipped split-step); (3) One mid-match belief that stats or video disproved.",
        metric: "3 written entries per competitive set",
      },
      {
        name: "Daily Attention Conditioning",
        detail:
          "Spend 5–10 minutes daily in quiet breath-focused awareness. The rep is never having an empty mind—it is noticing the exact instant attention drifts and returning cleanly without judgment. It trains the exact neural circuit required at 30–40 in a deciding set.",
        metric: "5–10 min daily · Notice → Return",
      },
    ],
  },
];

export const PACER_STAGES = [
  {
    id: "interrupt",
    index: "01",
    label: "Interrupt & Notice",
    mode: "Monitoring",
    startSec: 0,
    endSec: 5,
    cue: "Switch racket to off-hand. Walk to the back fence. One long exhale. Name your state in two neutral words.",
    prompts: ["Rushing", "Tight", "Annoyed", "Passive", "Calm"],
  },
  {
    id: "diagnose",
    index: "02",
    label: "Diagnose, Don't Judge",
    mode: "Error Taxonomy",
    startSec: 5,
    endSec: 10,
    cue: "Assign the last point to one neutral bucket—never 'I'm playing badly.' Extract the signal, discard the emotion.",
    prompts: ["Tactical", "Positioning", "Technical", "Attentional"],
  },
  {
    id: "commit",
    index: "03",
    label: "Commit to One Intention",
    mode: "Control",
    startSec: 10,
    endSec: 15,
    cue: "Choose one simple tactical play. No swing-mechanics checklist. If a pattern failed three times, switch.",
    prompts: ["Body Serve +1", "Heavy Cross BH", "Deep Middle", "Approach Line"],
  },
  {
    id: "release",
    index: "04",
    label: "Release to Autopilot",
    mode: "Metacognition OFF",
    startSec: 15,
    endSec: 20,
    cue: "Step to the baseline. Silence the inner commentator. Lock eyes on an external target—toss height, ball seam, opponent's strings.",
    prompts: ["Watch Seam", "Target Window", "Split-Step Cue"],
  },
] as const;
