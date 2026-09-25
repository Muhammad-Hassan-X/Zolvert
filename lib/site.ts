export const site = {
  name: "Zolvert",
  domain: "zolvert.com",
  url: "https://zolvert.com",
  email: "hello@zolvert.com",
  tagline: "B2B lead generation & AI automation",
  description:
    "Zolvert builds the lead generation, booking, and AI automation systems that help B2B companies fill their pipeline, shorten the sales cycle, and grow revenue without adding headcount.",
  nav: [
    { label: "Services", href: "#services" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Results", href: "#results" },
    { label: "Clients", href: "#clients" },
    { label: "Capabilities", href: "#capabilities" },
  ],
  cta: {
    primary: { label: "Book a call", href: "#book-a-call" },
    secondary: { label: "See how it works", href: "#how-it-works" },
  },
} as const;

export const services = [
  {
    icon: "target",
    title: "Lead generation",
    description:
      "Always-on inbound and outbound campaigns engineered for B2B buyers, with the offers and hooks that actually earn meetings.",
  },
  {
    icon: "funnel",
    title: "Client acquisition",
    description:
      "A repeatable system that turns cold pipelines into conversations — outreach, qualification, and booking handled end to end.",
  },
  {
    icon: "bolt",
    title: "AI sales enablement",
    description:
      "AI assistants that qualify inbound leads, prepare reps for every call, and draft the follow-up that keeps deals moving.",
  },
  {
    icon: "workflow",
    title: "Pipeline automation",
    description:
      "Your CRM, inbox, and calendar wired together so lead routing, tasks, and stage updates happen without manual work.",
  },
  {
    icon: "chart",
    title: "Attribution & analytics",
    description:
      "See exactly which channel, message, and touchpoint produces booked calls — not vanity metrics that look good in a deck.",
  },
  {
    icon: "check",
    title: "Sales ops & CRM setup",
    description:
      "A clean, enforced pipeline in HubSpot or Salesforce: stages, scoring, and reporting that your team actually uses.",
  },
] as const;

export const steps = [
  {
    title: "Audit",
    description: "We review your offer, market, and current pipeline to find the fastest path to more booked calls.",
  },
  {
    title: "Build",
    description: "Campaigns, AI workflows, and CRM infrastructure are built, tested, and wired into your stack.",
  },
  {
    title: "Launch",
    description: "Outreach starts, lead scoring goes live, and your team's calendar starts filling with qualified meetings.",
  },
  {
    title: "Scale",
    description: "We measure what converts, double down on what works, and hand over a system you own and control.",
  },
] as const;

export const outcomes = [
  { value: "3.2x", label: "More qualified leads", note: "in the first 90 days, on average" },
  { value: "+41%", label: "More booked calls", note: "month over month for active accounts" },
  { value: "2x", label: "Pipeline value", note: "from existing channels alone" },
  { value: "60%", label: "Less follow-up time", note: "automated with AI workflows" },
] as const;

export const testimonials = [
  {
    initials: "MK",
    name: "Maya Kovačević",
    role: "Head of Sales, Arcadia",
    quote:
      "Zolvert rebuilt our pipeline from the ground up. Three months in, our reps were spending their time on booked calls instead of chasing cold leads.",
    tone: "violet",
  },
  {
    initials: "JT",
    name: "James Thornton",
    role: "Founder, Northbeam",
    quote:
      "The AI qualification alone cut our response time from hours to seconds. Inbound that used to go cold now books before we close the laptop.",
    tone: "orange",
  },
  {
    initials: "LP",
    name: "Lea Petersen",
    role: "Demand Gen Lead, Circa",
    quote:
      "We finally know which campaigns produce revenue. Zolvert made our CRM a real pipeline instead of a graveyard of stale contacts.",
    tone: "emerald",
  },
] as const;

export const capabilities = [
  {
    icon: "bolt",
    eyebrow: "Inbound & chat",
    title: "AI qualification",
    rows: [
      { label: "New lead from website", note: "2 min ago" },
      { label: "AI: scored 87, routed to AC-2", note: "auto" },
      { label: "Call booked for Thursday", note: "confirmed" },
    ],
  },
  {
    icon: "funnel",
    eyebrow: "Outbound",
    title: "Outreach automation",
    rows: [
      { label: "Follow-up #3 sent", note: "sequenced" },
      { label: "Replied · booked a call", note: "qualified" },
      { label: "No answer → recycle to nurture", note: "queued" },
    ],
  },
  {
    icon: "workflow",
    eyebrow: "Operations",
    title: "Pipeline & reporting",
    rows: [
      { label: "CRM synced · 0 errors", note: "live" },
      { label: "Monthly report generated", note: "sent" },
      { label: "Forecast updated", note: "done" },
    ],
  },
] as const;

export const integrations = [
  "HubSpot",
  "Salesforce",
  "Gmail",
  "Google Calendar",
  "LinkedIn",
  "Zapier",
  "Slack",
  "OpenAI",
] as const;

export const clientWordmarks = ["ARCADIA", "northbeam", "CIRCA", "vela.", "HARBORLINE"] as const;

export const testimonialsRating = 5;

export const footer = {
  columns: [
    {
      title: "Services",
      links: [
        { label: "Lead generation", href: "#services" },
        { label: "Client acquisition", href: "#services" },
        { label: "AI automation", href: "#capabilities" },
        { label: "Sales ops & CRM", href: "#capabilities" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Clients", href: "#clients" },
        { label: "Contact", href: "#book-a-call" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "How it works", href: "#how-it-works" },
        { label: "Results", href: "#results" },
        { label: "Privacy policy", href: "#" },
        { label: "Terms of service", href: "#" },
      ],
    },
  ],
} as const;

export const social = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/zolvert", icon: "linkedin" },
  { label: "X (Twitter)", href: "https://x.com/zolvert", icon: "x" },
] as const;