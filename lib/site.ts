export const site = {
  name: "Zolvert",
  domain: "zolvert.com",
  url: "https://zolvert.com",
  email: "contact@zolvert.com",
  tagline: "B2B lead generation & AI automation",
  description:
    "Zolvert builds the lead generation, booking, and AI automation systems that help B2B companies fill their pipeline, shorten the sales cycle, and grow revenue without adding headcount.",
  nav: [
    { label: "Services", href: "#services" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Results", href: "#results" },
    { label: "Clients", href: "#clients" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Packages", href: "#packages" },
    { label: "FAQ", href: "#faq" },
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

export const packages = [
  {
    name: "Performance",
    tagline: "Test our model — without paying a management fee upfront.",
    price: "€0 upfront",
    priceNote: "You only cover the advertising budget",
    blurb:
      "Get started with a live client acquisition campaign. Evaluate the quality of the leads and opportunities we generate before committing to a larger setup.",
    features: [
      "Client acquisition campaign setup",
      "Meta Ads lead generation",
      "Campaign management & optimization",
      "Weekly performance reporting",
    ],
    cta: { label: "Start with Performance", href: "#book-a-call" },
    featured: false,
  },
  {
    name: "Growth",
    tagline: "A consistent lead-generation engine, month after month.",
    price: "€1,900/mo",
    priceNote: "Plus advertising budget",
    blurb:
      "A managed growth system that compounds: paid acquisition, nurture flows, and pipeline reporting wired together and optimized every week.",
    features: [
      "Everything in Performance",
      "Landing pages & offers that convert",
      "Email & CRM automation",
      "Lead qualification & routing",
      "Monthly strategy call",
      "Dedicated growth manager",
    ],
    cta: { label: "Build Your Engine", href: "#book-a-call" },
    featured: true,
  },
  {
    name: "Scale",
    tagline: "We build the complete system for you — and hand over the keys.",
    price: "Custom",
    priceNote: "Tailored to your stack & goals",
    blurb:
      "The full Zolvert operating system: inbound + outbound acquisition, AI automation, and a CRM your team actually runs — built and trained for you.",
    features: [
      "Everything in Growth",
      "AI qualification & follow-up automation",
      "Full CRM & pipeline build-out",
      "Sales team training & playbooks",
      "Quarterly growth reviews",
    ],
    cta: { label: "Talk to Us", href: "#book-a-call" },
    featured: false,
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

export const caseStudies = [
  {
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
    company: "Northbeam",
    industry: "Boutique consulting · Strategy",
    metricValue: "€240k",
    metricLabel: "pipeline value in 90 days",
    summary:
      "A consulting firm selling €30k+ engagements had no repeatable acquisition system. We wired inbound qualification, AI follow-up, and CRM automation so every enquiry got a response in minutes — and partners only touched qualified work.",
    quote:
      "The AI follow-up is relentless in the best way. Deals that used to go silent now come back to life on their own.",
  },
] as const;

export const faqs = [
  {
    q: "How fast will we see results?",
    a: "Most accounts have live campaigns within 2–3 weeks of kickoff. The first qualified calls usually book in the first 30 days; compounding results arrive from month two or three onward.",
  },
  {
    q: "What does it cost?",
    a: "There are two real costs: the engagement fee (see Packages) and the advertising budget, which you control and pay directly to the platforms. Meta Ads is where we start; there is never a hidden markup on media.",
  },
  {
    q: "Do you work with our existing tools and CRM?",
    a: "Yes. We build inside HubSpot, Salesforce, Pipedrive, and most modern stacks. If your CRM is being ignored, we clean it up and make it the system of record — or recommend a simpler alternative.",
  },
  {
    q: "What do you need from us to get started?",
    a: "One hour to map your offer, buyers, and current pipeline, plus access to your platforms. Strategy, creative, copy, and automation are all handled by us — you stay focused on selling.",
  },
  {
    q: "Who owns the accounts, data, and campaigns?",
    a: "You do, always. Accounts, ads, and automations live under your business. We hand over a documented system you can run yourself, and training to keep it that way.",
  },
  {
    q: "Is there a long-term contract?",
    a: "No. Every engagement runs month-to-month after the first setup period, because we only keep clients whose system is producing. If the numbers are not there, cancel with 30 days notice.",
  },
] as const;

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
        { label: "Case studies", href: "#case-studies" },
        { label: "FAQ", href: "#faq" },
        { label: "Privacy policy", href: "/privacy" },
        { label: "Terms of service", href: "/terms" },
      ],
    },
  ],
} as const;

export const social = [
  { label: "YouTube", href: "https://www.youtube.com/@zolvertofficial", icon: "youtube", color: "#FF0000" },
  { label: "Facebook", href: "https://facebook.com/zolvert.official", icon: "facebook", color: "#0866FF" },
  { label: "Instagram", href: "https://www.instagram.com/zolvert.official/", icon: "instagram", color: "#FF0069" },
  { label: "X (Twitter)", href: "https://x.com/zolvertofficial", icon: "x", color: "#FFFFFF" },
  { label: "Pinterest", href: "https://www.pinterest.com/zolvertofficial/", icon: "pinterest", color: "#BD081C" },
  { label: "TikTok", href: "https://www.tiktok.com/@zolvertofficial", icon: "tiktok", color: "#FFFFFF" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/zolvert/", icon: "linkedin", color: "#0A66C2" },
] as const;
