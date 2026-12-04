/**
 * Every piece of social proof on the site lives here: testimonials, case studies,
 * client wordmarks and Results stats.
 *
 * Only items with `verified: true` are rendered. An item may be marked verified only
 * once the owner has confirmed it is real and approved for publishing.
 * Everything below defaults to `false` until that confirmation exists.
 *
 * TODO(proof): confirm which items are real, add a source for every number
 * (period + number of accounts), then flip `verified` to true.
 */

export type AvatarTone = "orange" | "pink" | "violet" | "emerald";

export type Testimonial = {
  verified: boolean;
  initials: string;
  name: string;
  role: string;
  quote: string;
  tone: AvatarTone;
};

export type CaseStudy = {
  verified: boolean;
  company: string;
  industry: string;
  metricValue: string;
  metricLabel: string;
  summary: string;
  quote?: string;
};

export type ClientWordmark = {
  verified: boolean;
  name: string;
};

export type ResultStat = {
  verified: boolean;
  value: string;
  label: string;
  note: string;
  /** Where the number comes from, e.g. "Jan–Jun 2026, 7 active accounts". Required to publish. */
  source?: string;
};

// TODO(proof): unconfirmed. These names also appear in the client wordmarks and case studies.
export const testimonials: Testimonial[] = [
  {
    verified: false,
    initials: "MK",
    name: "Maya Kovačević",
    role: "Head of Sales, Arcadia",
    quote:
      "Zolvert rebuilt our pipeline from the ground up. Three months in, our reps were spending their time on booked calls instead of chasing cold leads.",
    tone: "violet",
  },
  {
    verified: false,
    initials: "JT",
    name: "James Thornton",
    role: "Founder, Northbeam",
    quote:
      "The AI qualification alone cut our response time from hours to seconds. Inbound that used to go cold now books before we close the laptop.",
    tone: "orange",
  },
  {
    verified: false,
    initials: "LP",
    name: "Lea Petersen",
    role: "Demand Gen Lead, Circa",
    quote:
      "We finally know which campaigns produce revenue. Zolvert made our CRM a real pipeline instead of a graveyard of stale contacts.",
    tone: "emerald",
  },
];

// TODO(proof): unconfirmed. Add a founder-built example here once one is ready.
export const caseStudies: CaseStudy[] = [
  {
    verified: false,
    company: "ARCADIA",
    industry: "B2B SaaS · Sales intelligence",
    metricValue: "×5",
    metricLabel: "booked meetings per month",
    summary:
      "Cold outreach produced a handful of meetings a month and zero predictability. Zolvert rebuilt the offer, sequencing, and lead routing around their demo — 12 qualified meetings booked in month one, then held steady.",
    quote:
      "We finally have a pipeline we can plan against. Zolvert turned outreach from a chore into our most predictable revenue channel.",
  },
  {
    verified: false,
    company: "Northbeam",
    industry: "Boutique consulting · Strategy",
    metricValue: "€240k",
    metricLabel: "pipeline value in 90 days",
    summary:
      "A consulting firm selling €30k+ engagements had no repeatable acquisition system. We wired inbound qualification, AI follow-up, and CRM automation so every enquiry got a response in minutes — and partners only touched qualified work.",
    quote:
      "The AI follow-up is relentless in the best way. Deals that used to go silent now come back to life on their own.",
  },
];

// TODO(proof): unconfirmed client names.
export const clientWordmarks: ClientWordmark[] = [
  { verified: false, name: "ARCADIA" },
  { verified: false, name: "northbeam" },
  { verified: false, name: "CIRCA" },
  { verified: false, name: "vela." },
  { verified: false, name: "HARBORLINE" },
];

// TODO(proof): each stat needs a real source before it can be verified.
export const resultStats: ResultStat[] = [
  { verified: false, value: "3.2x", label: "More qualified leads", note: "in the first 90 days, on average" },
  { verified: false, value: "+41%", label: "More booked calls", note: "month over month for active accounts" },
  { verified: false, value: "2x", label: "Pipeline value", note: "from existing channels alone" },
  { verified: false, value: "60%", label: "Less follow-up time", note: "automated with AI workflows" },
];

/**
 * Feature flag for the Results section. Off unless SHOW_RESULTS=true is set at build time,
 * and even then only verified stats are shown.
 */
const showResultsFlag = process.env.SHOW_RESULTS === "true";

export const verified = {
  testimonials: testimonials.filter((t) => t.verified),
  caseStudies: caseStudies.filter((c) => c.verified),
  clientWordmarks: clientWordmarks.filter((c) => c.verified),
  resultStats: showResultsFlag ? resultStats.filter((s) => s.verified && s.source) : [],
};

/** Homepage section ids that are hidden because they have nothing verified to show. */
export const hiddenSections = new Set<string>(
  [
    verified.resultStats.length === 0 && "results",
    verified.testimonials.length === 0 && "clients",
    verified.caseStudies.length === 0 && "case-studies",
  ].filter((id): id is string => Boolean(id))
);

/** True when a "#id" or "/#id" link points at a homepage section that is currently hidden. */
export const linksToHiddenSection = (href: string) => {
  const hash = href.split("#")[1];
  return hash !== undefined && hiddenSections.has(hash);
};
