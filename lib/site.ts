export const site = {
  name: "Zolvert",
  domain: "zolvert.com",
  url: "https://www.zolvert.com",
  email: "contact@zolvert.com",
  bookingUrl: "https://cal.com/zolvert/meet-the-founder",
  tagline: "B2B lead generation & AI automation",
  description:
    "Zolvert builds the lead generation, booking, and AI automation systems that help B2B companies fill their pipeline, shorten the sales cycle, and grow revenue without adding headcount.",
  nav: [
    { label: "Services", href: "#services" },
    { label: "Results", href: "#results" },
    { label: "Pricing", href: "#packages" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: {
    primary: { label: "Book a call", href: "#book-a-call" },
    secondary: { label: "See how it works", href: "#how-it-works" },
  },
} as const;

/** Homepage <title>, also the default title for any page that sets none. */
export const HOME_TITLE = "B2B Lead Generation & AI Sales Automation Agency | Zolvert";

/** The single delivery promise, used everywhere it appears. */
export const deliveryPromise = "First campaigns live in 2–3 weeks";

export const hero = {
  title: "More qualified leads, more booked calls, more clients.",
  // TODO(icp): name the ideal client precisely once confirmed (B2B SaaS & consulting, local service businesses, or both).
  subline:
    "For B2B companies selling high-value services and software. We build the campaigns, AI follow-up and CRM automation that turn interest into booked calls, and hand you a system you own.",
  chips: [deliveryPromise, "You own every account and automation", "Month-to-month after setup"],
} as const;

export const founder = {
  name: "Muhammad Hassan",
  role: "Founder, Zolvert",
  initials: "MH",
  linkedin: "https://www.linkedin.com/in/muhammad-hassan-x",
  /** 800×1000 portrait (4:5), matching the frame it is shown in. */
  photo: "/founder.jpg" as string | null,
  why: [
    "Most growth problems are not a missing tool. They are gaps between tools: an ad that fills a form nobody answers for a day, a booked call that never reaches the CRM.",
    "Zolvert builds the whole path, from the first click to the booked call and the CRM record, so every step is measured and nothing falls through.",
  ],
  // TODO(asset): short founder bio. Keep it factual; no inflated experience claims.
  bio: "Every engagement is scoped, built and reviewed with the founder directly. No hand-offs to a junior team you never meet.",
} as const;

/** Tools Zolvert builds with (credibility strip). Text wordmarks, not brand logos. */
export const tools = [
  "HubSpot",
  "Salesforce",
  "GoHighLevel",
  "n8n",
  "OpenAI",
  "Meta",
  "Google Calendar",
  "Slack",
] as const;

export type Pillar = {
  slug: string;
  /** The service page this card links to. */
  href: string;
  /** Further service pages for this outcome, linked under the card. */
  related: { label: string; href: string }[];
  name: string;
  outcome: string;
  summary: string;
  deliverables: string[];
  timeframe: string;
  diagram: "acquire" | "convert" | "operate";
};

export const pillars: Pillar[] = [
  {
    slug: "lead-generation",
    href: "/services/b2b-lead-generation",
    related: [
      { label: "Cold email outreach", href: "/services/cold-email-outreach" },
      { label: "Meta ads lead generation", href: "/services/meta-ads-lead-generation" },
    ],
    name: "Get more leads",
    outcome: "A steady flow of buyers who fit your offer.",
    summary:
      "Paid and outbound campaigns built around one offer your buyers actually want, with lead quality reported every week, not just lead volume.",
    deliverables: [
      "Meta Ads lead generation campaigns",
      "Offer, landing page and lead form built to convert",
      "Outbound sequences to your target accounts",
      "Weekly lead-quality reporting",
    ],
    timeframe: "Live in 2–3 weeks",
    diagram: "acquire",
  },
  {
    slug: "ai-qualification-and-booking",
    href: "/services/ai-automation",
    related: [],
    name: "Convert more leads",
    outcome: "Every enquiry answered in minutes, not hours.",
    summary:
      "AI qualification scores each lead the moment it arrives, follows up automatically and books qualified buyers straight into your calendar.",
    deliverables: [
      "AI qualification and lead scoring",
      "Automated follow-up by email and chat",
      "Direct-to-calendar booking",
      "Routing to the right person on your team",
    ],
    timeframe: "Built alongside campaigns, weeks 2–3",
    diagram: "convert",
  },
  {
    slug: "sales-ops-and-automation",
    href: "/services/crm-gohighlevel-setup",
    related: [],
    name: "Run it on autopilot",
    outcome: "A pipeline you can plan against.",
    summary:
      "Your CRM, inbox and calendar wired together, with stage updates, tasks and reporting that happen without anyone touching a spreadsheet.",
    deliverables: [
      "CRM setup in HubSpot, Salesforce or GoHighLevel",
      "Pipeline stages, tasks and updates automated",
      "Source-to-revenue attribution",
      "Monthly reporting and review",
    ],
    timeframe: "Month 2 onward",
    diagram: "operate",
  },
];

/** "Who we work with" cards. Problems are typical situations, not client claims. */
export const audiences = [
  {
    name: "B2B SaaS",
    examples: "Sales-led software, from seed to Series B",
    problem: "Demos depend on outbound that runs hot and cold, so pipeline is hard to forecast.",
    build: "One offer, outbound sequences to target accounts and demo booking straight into your reps' calendars.",
    href: "/services/cold-email-outreach",
    linkLabel: "Cold email outreach",
  },
  {
    name: "Consulting firms",
    examples: "Strategy, operations and specialist advisory",
    problem: "High-value enquiries wait hours or days for a reply, and partners spend time on poor fits.",
    build: "AI qualification and follow-up within minutes, with only qualified buyers reaching a partner's calendar.",
    href: "/services/ai-automation",
    linkLabel: "AI automation",
  },
  {
    name: "Professional services",
    examples: "Accounting, legal, finance and IT services",
    problem: "Growth relies on referrals, and there is no channel you can turn up when you need more work.",
    build: "Meta Ads lead generation with a landing page and lead form built around one clear offer.",
    href: "/services/meta-ads-lead-generation",
    linkLabel: "Meta ads lead generation",
  },
  {
    name: "Agencies and studios",
    examples: "Marketing, design and development partners",
    problem: "Leads arrive from five places and live in inboxes and spreadsheets instead of one pipeline.",
    build: "A CRM in HubSpot, Salesforce or GoHighLevel with stages, tasks and reporting that update themselves.",
    href: "/services/crm-gohighlevel-setup",
    linkLabel: "CRM and GoHighLevel setup",
  },
] as const;

export const timeline = [
  {
    when: "Week 1",
    title: "Audit",
    zolvert: "Reviews your offer, buyers, current pipeline and tracking, then maps the system.",
    client: "A one-hour kickoff call and access to ad accounts, CRM and calendar.",
  },
  {
    when: "Weeks 2–3",
    title: "Build",
    zolvert: "Builds campaigns, landing pages, AI follow-up and CRM automations, and tests them end to end.",
    client: "Approves the offer and creative; connects the calendar.",
  },
  {
    when: "Week 3",
    title: "Launch",
    zolvert: "Campaigns go live; lead scoring and booking switch on; daily monitoring starts.",
    client: "Takes the booked calls.",
  },
  {
    when: "Month 2+",
    title: "Scale",
    zolvert: "Measures what converts, moves budget to it and adds channels. Monthly review.",
    client: "Feedback on lead quality; a monthly strategy call.",
  },
] as const;

/** Example events for the automation showcase. Illustrative, labelled as such on the page. */
export type LogEvent = { text: string; tool: string; state: "live" | "booked" | "done" };

export const showcase: { name: string; events: LogEvent[] }[] = [
  {
    name: "Inbound",
    events: [
      { text: "New lead from Meta form", tool: "Meta", state: "live" },
      { text: "AI scored 87 · fits ICP", tool: "OpenAI", state: "done" },
      { text: "Reply sent in 41s", tool: "n8n", state: "done" },
      { text: "Call booked · Thu 14:00", tool: "Google Calendar", state: "booked" },
      { text: "Website enquiry received", tool: "HubSpot", state: "live" },
      { text: "Routed to sales lead", tool: "Slack", state: "done" },
    ],
  },
  {
    name: "Outbound",
    events: [
      { text: "Sequence step 2 sent", tool: "n8n", state: "done" },
      { text: "Reply detected · positive", tool: "OpenAI", state: "live" },
      { text: "Meeting booked · Tue 10:30", tool: "Google Calendar", state: "booked" },
      { text: "No reply → moved to nurture", tool: "HubSpot", state: "done" },
      { text: "New account list synced", tool: "Salesforce", state: "done" },
      { text: "Rep notified of hot reply", tool: "Slack", state: "live" },
    ],
  },
  {
    name: "Operations",
    events: [
      { text: "Deal stage → Proposal", tool: "HubSpot", state: "done" },
      { text: "CRM sync · 0 errors", tool: "n8n", state: "live" },
      { text: "Weekly report sent", tool: "Slack", state: "done" },
      { text: "Source attributed: Meta Ads", tool: "Salesforce", state: "done" },
      { text: "No-show → reschedule link sent", tool: "GoHighLevel", state: "live" },
      { text: "Forecast updated", tool: "HubSpot", state: "done" },
    ],
  },
];

export const showcaseTools = ["Meta", "OpenAI", "n8n", "HubSpot", "Salesforce", "GoHighLevel", "Google Calendar", "Slack"] as const;

export type Package = {
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  bestFor: string;
  minTerm: string;
  features: string[];
  cta: { label: string; href: string };
  featured: boolean;
};

export const packages: Package[] = [
  {
    name: "Performance",
    tagline: "Test the model before paying a management fee.",
    price: "€0 upfront",
    priceNote: "You cover the advertising budget",
    bestFor: "Teams that want to judge lead quality before committing.",
    // TODO(pricing): confirm the minimum term for each package.
    minTerm: "Month-to-month · 30 days' notice",
    features: [
      "Client acquisition campaign setup",
      "Meta Ads lead generation",
      "Campaign management and optimisation",
      "Weekly performance reporting",
    ],
    cta: { label: "Apply for Performance", href: "#qualify" },
    featured: false,
  },
  {
    name: "Growth",
    tagline: "A consistent flow of qualified calls, month after month.",
    price: "€1,900/mo",
    priceNote: "Plus advertising budget",
    bestFor: "Companies ready for a steady monthly flow of qualified calls.",
    minTerm: "Month-to-month after setup · 30 days' notice",
    features: [
      "Everything in Performance",
      "Landing pages and offers",
      "Email and CRM automation",
      "Lead qualification and routing",
      "Monthly strategy call",
      "Dedicated growth manager",
    ],
    cta: { label: "Book a call", href: "#book-a-call" },
    featured: true,
  },
  {
    name: "Scale",
    tagline: "The complete system, built for you and handed over.",
    price: "Custom",
    priceNote: "Scoped to your stack and goals",
    bestFor: "Teams that want the full system built, owned and run in-house.",
    minTerm: "Fixed build, then month-to-month",
    features: [
      "Everything in Growth",
      "AI qualification and follow-up automation",
      "Full CRM and pipeline build-out",
      "Sales team training and playbooks",
      "Quarterly growth reviews",
    ],
    cta: { label: "Talk to us", href: "#book-a-call" },
    featured: false,
  },
];

/** "Why Zolvert" rows. Only claims the site already makes elsewhere (pricing, FAQ, hero). */
export const whyZolvert = [
  {
    title: "One team for the whole path",
    body: "Ads, AI follow-up, booking and CRM are built together, so a lead is never left waiting in a gap between tools and every step is measured.",
  },
  {
    title: "You own everything",
    body: "Accounts, campaigns and automations live under your business. You get a documented system and the training to run it yourself.",
  },
  {
    title: "Live in weeks, not quarters",
    body: "First campaigns go live 2–3 weeks after kickoff, with lead scoring and booking switched on from day one.",
  },
  {
    title: "No lock-in, no markup",
    body: "Month-to-month after setup with 30 days' notice. Your ad budget goes straight to the platforms, never through us.",
  },
] as const;

export const faqs = [
  {
    q: "How fast will we see results?",
    a: "First campaigns go live within 2–3 weeks of kickoff. The first qualified calls usually book within 30 days, and results build from month two onward as we move budget to what converts.",
  },
  {
    q: "What does it cost?",
    a: "There are two costs: the engagement fee (see Pricing) and the advertising budget, which you control and pay directly to the platforms. There is never a markup on media.",
  },
  {
    q: "Is there a minimum ad budget?",
    // TODO(copy): add a concrete minimum if there is one.
    a: "It depends on your market and the value of a customer. On the call we work back from your target cost per booked call and recommend a starting budget, so you know the number before anything goes live.",
  },
  {
    q: "Do you work with our existing tools and CRM?",
    a: "Yes. We build inside HubSpot, Salesforce, GoHighLevel, Pipedrive and most modern stacks. If your CRM is being ignored, we clean it up and make it the system of record, or recommend a simpler one.",
  },
  {
    q: "Which industries do you work with?",
    // TODO(copy): align with the confirmed ideal client profile.
    a: "B2B companies with a considered sale, such as software, consulting and professional services, where one new client is worth enough to justify a proper acquisition system. If you're unsure, ask on the call.",
  },
  {
    q: "What do you need from us to get started?",
    a: "One hour to map your offer, buyers and current pipeline, plus access to your platforms. Strategy, creative, copy and automation are handled by us, so you stay focused on selling.",
  },
  {
    q: "Who owns the accounts, data and campaigns?",
    a: "You do, always. Accounts, ads and automations live under your business. We hand over a documented system you can run yourself, with training to keep it that way.",
  },
  {
    q: "How long is the contract?",
    a: "Engagements run month-to-month after the first setup period, with 30 days' notice. We only want to keep clients whose system is producing.",
  },
] as const;

export const footer = {
  columns: [
    {
      title: "Services",
      links: [
        { label: "B2B lead generation", href: "/services/b2b-lead-generation" },
        { label: "Cold email outreach", href: "/services/cold-email-outreach" },
        { label: "AI automation", href: "/services/ai-automation" },
        { label: "CRM & GoHighLevel setup", href: "/services/crm-gohighlevel-setup" },
        { label: "Meta ads lead generation", href: "/services/meta-ads-lead-generation" },
        { label: "All services", href: "/services" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Case studies", href: "/case-studies" },
        { label: "Contact", href: "/contact" },
        { label: "Pricing", href: "/#packages" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "How it works", href: "/#how-it-works" },
        { label: "Results", href: "/#results" },
        { label: "FAQ", href: "/#faq" },
        { label: "Privacy policy", href: "/privacy" },
        { label: "Terms of service", href: "/terms" },
      ],
    },
  ],
} as const;

/** Official profiles, confirmed by the owner. Also used as the JSON-LD sameAs list. */
export const social = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/zolvert/", icon: "linkedin" },
  { label: "YouTube", href: "https://www.youtube.com/@zolvertofficial", icon: "youtube" },
  { label: "Instagram", href: "https://www.instagram.com/zolvert.official/", icon: "instagram" },
  { label: "Facebook", href: "https://facebook.com/zolvert.official", icon: "facebook" },
  { label: "X (Twitter)", href: "https://x.com/zolvertofficial", icon: "x" },
  { label: "TikTok", href: "https://www.tiktok.com/@zolvertofficial", icon: "tiktok" },
  { label: "Pinterest", href: "https://www.pinterest.com/zolvertofficial/", icon: "pinterest" },
] as const;
