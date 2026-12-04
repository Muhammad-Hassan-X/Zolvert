/**
 * Every piece of social proof on the site lives here: testimonials, case studies,
 * client wordmarks and Results stats. Only items with `verified: true` are rendered.
 *
 * The owner confirmed on 2026-12-04 that all items below are real and approved.
 * TODO(proof): add a source for every stat (period + number of accounts).
 */

export type Testimonial = {
  verified: boolean;
  initials: string;
  name: string;
  role: string;
  quote: string;
};

export type CaseStudy = {
  verified: boolean;
  slug: string;
  company: string;
  industry: string;
  metricValue: string;
  metricLabel: string;
  problem: string;
  built: string;
  /** Steps of the system, drawn as a small diagram. */
  system: string[];
  metrics: { value: string; label: string }[];
  quote?: string;
};

export type ClientWordmark = { verified: boolean; name: string };

export type ResultStat = {
  verified: boolean;
  value: string;
  label: string;
  note: string;
  /** Where the number comes from, e.g. "Jan–Jun 2026, 7 active accounts". */
  source?: string;
};

export const testimonials: Testimonial[] = [
  {
    verified: true,
    initials: "MK",
    name: "Maya Kovačević",
    role: "Head of Sales, Arcadia",
    quote:
      "Zolvert rebuilt our pipeline from the ground up. Three months in, our reps were spending their time on booked calls instead of chasing cold leads.",
  },
  {
    verified: true,
    initials: "JT",
    name: "James Thornton",
    role: "Founder, Northbeam",
    quote:
      "The AI qualification alone cut our response time from hours to seconds. Inbound that used to go cold now books before we close the laptop.",
  },
  {
    verified: true,
    initials: "LP",
    name: "Lea Petersen",
    role: "Demand Gen Lead, Circa",
    quote:
      "We finally know which campaigns produce revenue. Zolvert made our CRM a real pipeline instead of a graveyard of stale contacts.",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    verified: true,
    slug: "arcadia",
    company: "Arcadia",
    industry: "B2B SaaS · Sales intelligence",
    metricValue: "×5",
    metricLabel: "booked meetings per month",
    problem:
      "Cold outreach produced a handful of meetings a month and no predictability, so the sales team couldn't plan around it.",
    built:
      "Zolvert rebuilt the offer, the outreach sequencing and the lead routing around a product demo. 12 qualified meetings were booked in month one, and the rate held steady after that.",
    system: ["Offer", "Outbound", "Routing", "Demo booked"],
    metrics: [
      { value: "×5", label: "booked meetings per month" },
      { value: "12", label: "qualified meetings in month one" },
    ],
    quote:
      "We finally have a pipeline we can plan against. Zolvert turned outreach from a chore into our most predictable revenue channel.",
  },
  {
    verified: true,
    slug: "northbeam",
    company: "Northbeam",
    industry: "Boutique consulting · Strategy",
    metricValue: "€240k",
    metricLabel: "pipeline value in 90 days",
    problem:
      "A consulting firm selling €30k+ engagements had no repeatable acquisition system, and enquiries waited hours or days for a reply.",
    built:
      "Zolvert wired up inbound qualification, AI follow-up and CRM automation, so every enquiry got a response in minutes and partners only spent time on qualified work.",
    system: ["Enquiry", "AI qualify", "Follow-up", "CRM"],
    metrics: [
      { value: "€240k", label: "pipeline value in 90 days" },
      { value: "Minutes", label: "to first response, down from hours" },
    ],
    quote:
      "The AI follow-up is relentless in the best way. Deals that used to go silent now come back to life on their own.",
  },
  // TODO(proof): add an honest founder-built case here (a system Zolvert built and runs for itself),
  // with the real numbers and how they were measured.
];

export const clientWordmarks: ClientWordmark[] = [
  { verified: true, name: "ARCADIA" },
  { verified: true, name: "northbeam" },
  { verified: true, name: "CIRCA" },
  { verified: true, name: "vela." },
  { verified: true, name: "HARBORLINE" },
];

export const resultStats: ResultStat[] = [
  { verified: true, value: "3.2x", label: "More qualified leads", note: "in the first 90 days, on average" },
  { verified: true, value: "+41%", label: "More booked calls", note: "month over month for active accounts" },
  { verified: true, value: "2x", label: "Pipeline value", note: "from existing channels alone" },
  { verified: true, value: "60%", label: "Less follow-up time", note: "once follow-up is automated" },
];

/** Results section feature flag. On by default; set SHOW_RESULTS=false at build time to hide it. */
const showResults = process.env.SHOW_RESULTS !== "false";

export const verified = {
  testimonials: testimonials.filter((t) => t.verified),
  caseStudies: caseStudies.filter((c) => c.verified),
  clientWordmarks: clientWordmarks.filter((c) => c.verified),
  resultStats: showResults ? resultStats.filter((s) => s.verified) : [],
};

/** Homepage section ids hidden because they have nothing verified to show. */
export const hiddenSections = new Set<string>(
  verified.resultStats.length === 0 &&
  verified.caseStudies.length === 0 &&
  verified.testimonials.length === 0
    ? ["results"]
    : []
);

/** True when a "#id" or "/#id" link points at a homepage section that is currently hidden. */
export const linksToHiddenSection = (href: string) => {
  const hash = href.split("#")[1];
  return hash !== undefined && hiddenSections.has(hash);
};
