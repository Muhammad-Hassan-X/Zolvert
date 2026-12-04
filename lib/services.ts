/**
 * Service pages (/services/[slug]). One entry per page: the sitemap, header menu,
 * /services index and llms.txt all read this list, so a new entry appears everywhere.
 *
 * Copy is based on what the homepage already says. Anything that needs a real number
 * or client is marked with a [ADD ...] placeholder instead of being invented.
 */

export type ServiceStep = { title: string; body: string };
export type ServiceFaq = { q: string; a: string };

export type ServicePage = {
  slug: string;
  /** Short label for menus and link lists. */
  label: string;
  /** <title> without the " | Zolvert" suffix. */
  title: string;
  /** Meta description, 140–160 characters. */
  description: string;
  /** The page's single H1. */
  h1: string;
  /** One-line outcome under the H1. */
  outcome: string;
  intro: string[];
  diagram: "acquire" | "convert" | "operate";
  whoFor: string[];
  deliverables: string[];
  timeframe: string;
  steps: ServiceStep[];
  why: ServiceStep[];
  /** A verified case study slug from content/proof.ts, or a placeholder to fill in. */
  proof: { caseStudy: string } | { placeholder: string };
  faqs: ServiceFaq[];
};

export const services: ServicePage[] = [
  {
    slug: "b2b-lead-generation",
    label: "B2B lead generation",
    title: "B2B Lead Generation Agency for High-Value Services & Software",
    description:
      "B2B lead generation built as one system: offer, paid and outbound campaigns, AI qualification and booking. First campaigns live in 2–3 weeks.",
    h1: "B2B lead generation that ends in booked calls",
    outcome: "A steady flow of buyers who fit your offer, measured by booked calls, not clicks.",
    intro: [
      "Most B2B lead generation stops at the form fill. Leads arrive, wait a day for a reply, and go cold before anyone on your team speaks to them. Zolvert builds the whole path instead: the offer, the campaigns that bring buyers in, the follow-up that answers them in minutes, and the CRM that records every step.",
      "We work with B2B companies selling high-value services and software, where one new client is worth enough to justify a proper acquisition system. Campaigns run on paid social and outbound, and every week you see lead quality, not just lead volume.",
    ],
    diagram: "acquire",
    whoFor: [
      "B2B software and consulting firms with a considered, high-value sale",
      "Teams whose pipeline depends on referrals and needs a repeatable source",
      "Founders who want booked calls without hiring a full marketing team",
      "Sales teams spending their week chasing leads that never fit",
    ],
    deliverables: [
      "Offer, landing page and lead form built to convert",
      "Meta Ads lead generation campaigns",
      "Outbound sequences to your target accounts",
      "AI qualification and direct-to-calendar booking",
      "CRM setup so every lead and call is recorded",
      "Weekly lead-quality reporting",
    ],
    timeframe: "First campaigns live in 2–3 weeks",
    steps: [
      {
        title: "Audit",
        body: "In week one we review your offer, your buyers, your current pipeline and your tracking, then map the system. You give us a one-hour kickoff call and access to your ad accounts, CRM and calendar.",
      },
      {
        title: "Build",
        body: "In weeks two and three we build the campaigns, landing pages, AI follow-up and CRM automations, and test them end to end. You approve the offer and creative and connect your calendar.",
      },
      {
        title: "Launch",
        body: "Campaigns go live, lead scoring and booking switch on, and daily monitoring starts. Your job is to take the booked calls.",
      },
      {
        title: "Scale",
        body: "From month two we measure what converts, move budget to it and add channels. Every month we review results with you on a strategy call.",
      },
    ],
    why: [
      {
        title: "One system, not a stack of parts",
        body: "Ads, follow-up, booking and the CRM are designed together, so a lead never waits in a gap between tools.",
      },
      {
        title: "Measured from click to booked call",
        body: "Every stage is tracked, so budget and copy decisions are made on booked calls and pipeline, not on cost per click.",
      },
      {
        title: "Yours to keep",
        body: "Accounts, ads and automations live in your business. The system is documented and handed over, with training to run it yourself.",
      },
    ],
    proof: { caseStudy: "arcadia" },
    faqs: [
      {
        q: "How fast will we see leads?",
        a: "First campaigns go live within 2–3 weeks of kickoff. The first qualified calls usually book within 30 days, and results build from month two as budget moves to what converts.",
      },
      {
        q: "Which channels do you use for B2B lead generation?",
        a: "Meta Ads lead generation and outbound sequences to your target accounts, chosen around where your buyers are. We add channels once the first one is producing booked calls.",
      },
      {
        q: "How do you measure lead quality?",
        a: "Every lead is scored against your ideal client profile when it arrives, and the CRM records whether it booked, showed up and became pipeline. Weekly reports show booked calls and qualified leads, not just volume.",
      },
      {
        q: "Who owns the ad accounts and the data?",
        a: "You do, always. Accounts, ads and automations live under your business, and you pay the platforms directly. There is never a markup on media.",
      },
    ],
  },
  {
    slug: "cold-email-outreach",
    label: "Cold email outreach",
    title: "Cold Email Outreach Agency for B2B Companies",
    description:
      "Cold email outreach for B2B: target account lists, personalised sequences, reply handling and meetings booked straight into your calendar.",
    h1: "Cold email outreach that books meetings",
    outcome: "Outbound sequences to the accounts you want, with every positive reply turned into a meeting.",
    intro: [
      "Cold email still works for B2B when it is aimed at the right accounts and followed up properly. Most outreach fails on the second half: a positive reply sits in an inbox, nobody books the meeting, and the account goes quiet. Zolvert builds outbound as part of the same system as your inbound, so replies are detected, routed and booked without anyone copying them between tools.",
      "We build your target account lists, write the sequences with you, run them, and connect them to your CRM and calendar. You see which accounts replied, which booked and which became pipeline.",
    ],
    diagram: "acquire",
    whoFor: [
      "B2B companies with a clear list of accounts they want to win",
      "Founder-led sales teams that need more first meetings",
      "Teams whose outbound replies get lost between inboxes and the CRM",
      "Companies adding outbound alongside paid lead generation",
    ],
    deliverables: [
      "Target account and contact lists built around your ideal client",
      "Sequence copy written around one clear offer",
      "Sending setup on domains and inboxes you own",
      "Reply detection, with positive replies flagged to your team",
      "Meetings booked straight into your calendar",
      "CRM sync, so every touch and reply is recorded",
    ],
    timeframe: "First sequences live in 2–3 weeks",
    steps: [
      {
        title: "Define the accounts",
        body: "We start from your best existing clients and agree the companies and roles to target, then build and check the lists before anything is sent.",
      },
      {
        title: "Write the sequence",
        body: "Each sequence is built around one offer your buyers want, written in plain language and approved by you. No templates sent to thousands of strangers.",
      },
      {
        title: "Send and handle replies",
        body: "Sequences run from sending accounts you own. Replies are read and sorted automatically: positive replies go to your team at once, others move to nurture.",
      },
      {
        title: "Book and measure",
        body: "Interested prospects book straight into your calendar, the CRM records the whole thread, and we review reply and meeting rates with you every month.",
      },
    ],
    why: [
      {
        title: "Replies never go cold",
        body: "Reply detection and routing mean a hot reply reaches the right person on your team while the prospect is still interested.",
      },
      {
        title: "Connected to the rest of your pipeline",
        body: "Outbound meetings land in the same CRM and reports as your inbound leads, so you can compare channels on booked calls and revenue.",
      },
      {
        title: "Your domains, your data",
        body: "Sending accounts, lists and sequences belong to your business and stay with you if we stop working together.",
      },
    ],
    proof: { caseStudy: "arcadia" },
    faqs: [
      {
        q: "Will cold email hurt my main domain's reputation?",
        a: "Sending is set up on separate domains and inboxes that you own, so your main company domain is not used for outreach. We agree the setup with you before anything is sent.",
      },
      {
        q: "Who writes the emails?",
        a: "We do, around an offer we agree together. You approve every sequence before it goes live, and we refine the copy based on reply rates.",
      },
      {
        q: "What happens when someone replies?",
        a: "Replies are detected and sorted automatically. Positive replies are flagged to your team and offered a booking link straight away; the rest move to a nurture sequence or are closed.",
      },
      {
        q: "Can outbound run alongside paid ads?",
        a: "Yes. Outbound and paid lead generation feed the same qualification, booking and CRM system, which is how we recommend running them.",
      },
    ],
  },
  {
    slug: "ai-automation",
    label: "AI automation",
    title: "AI Automation for Sales: n8n Workflows & AI Agents",
    description:
      "AI automation for B2B sales: n8n workflows and AI agents that qualify leads, follow up in minutes and book calls into your calendar.",
    h1: "AI automation for sales follow-up and booking",
    outcome: "Every enquiry answered in minutes, scored, followed up and booked, without anyone copying data between tools.",
    intro: [
      "Speed decides most B2B deals that start online. When an enquiry waits hours for a reply, the buyer has already spoken to someone else. Zolvert builds AI automation that answers every lead the moment it arrives, scores it against your ideal client, follows up by email and chat, and books qualified buyers straight into your calendar.",
      "We build with n8n workflows and AI agents connected to the tools you already use, such as HubSpot, Salesforce, GoHighLevel, Google Calendar and Slack. The workflows are documented and handed over, so you own them.",
    ],
    diagram: "convert",
    whoFor: [
      "Teams whose inbound leads wait hours or days for a first reply",
      "Sales teams spending time on leads that never fit",
      "Companies with several tools that don't talk to each other",
      "Founders who want follow-up to happen without them",
    ],
    deliverables: [
      "AI qualification and lead scoring on every new lead",
      "Automated follow-up by email and chat",
      "Direct-to-calendar booking for qualified buyers",
      "Routing to the right person on your team",
      "n8n workflows connecting your forms, CRM, calendar and Slack",
      "Documentation and a handover session",
    ],
    timeframe: "Built alongside campaigns, weeks 2–3",
    steps: [
      {
        title: "Map the follow-up",
        body: "We map what happens today from the moment a lead arrives to the moment it books, and agree the rules for a qualified lead with you.",
      },
      {
        title: "Build the workflows",
        body: "We build the n8n workflows and AI agents: scoring, replies, booking links, routing and CRM updates, all tested end to end before launch.",
      },
      {
        title: "Switch on",
        body: "Qualification and booking go live on real leads. We monitor every run in the first weeks and adjust the scoring and messages.",
      },
      {
        title: "Improve monthly",
        body: "We review which leads booked and which didn't, refine the prompts and rules, and add automations where your team still does manual work.",
      },
    ],
    why: [
      {
        title: "Answers in minutes, not hours",
        body: "Every lead gets a relevant reply while they are still looking, including evenings and weekends.",
      },
      {
        title: "Your team only talks to qualified buyers",
        body: "Scoring and routing send fitting leads to the right person and move the rest to nurture.",
      },
      {
        title: "Built on tools you own",
        body: "Workflows run in your accounts and are documented, so they keep working and can be changed without us.",
      },
    ],
    proof: { caseStudy: "northbeam" },
    faqs: [
      {
        q: "What is n8n and why do you use it?",
        a: "n8n is a workflow automation platform that connects your apps and AI models. We use it because workflows are visible, editable and can run in accounts you own, rather than being locked inside a black box.",
      },
      {
        q: "Will the AI reply to leads on its own?",
        a: "Yes, within rules you approve. The AI answers, asks qualifying questions and offers a booking link. Anything outside those rules is routed to a person on your team.",
      },
      {
        q: "Does it work with our CRM?",
        a: "We build inside HubSpot, Salesforce, GoHighLevel, Pipedrive and most modern stacks, so scores, replies and bookings are recorded where your team already works.",
      },
      {
        q: "Who owns the automations?",
        a: "You do. Workflows, prompts and accounts belong to your business, and we hand over documentation and training.",
      },
    ],
  },
  {
    slug: "crm-gohighlevel-setup",
    label: "CRM & GoHighLevel setup",
    title: "CRM & GoHighLevel Setup and Automation for B2B Teams",
    description:
      "CRM and GoHighLevel setup for B2B teams: pipelines, automated stage updates and tasks, source-to-revenue attribution and monthly reporting.",
    h1: "CRM and GoHighLevel setup your team will actually use",
    outcome: "A pipeline you can plan against, updated automatically from the first click to the signed deal.",
    intro: [
      "A CRM nobody updates is a graveyard of stale contacts. Zolvert sets up your CRM as the system of record for your pipeline: every lead, call and deal in one place, with stage updates, tasks and reporting that happen without anyone touching a spreadsheet.",
      "We build in GoHighLevel, HubSpot, Salesforce or Pipedrive. If your current CRM is being ignored, we clean it up and connect it to your campaigns, inbox and calendar, or recommend a simpler one.",
    ],
    diagram: "operate",
    whoFor: [
      "Teams whose CRM is out of date or ignored",
      "Companies moving to GoHighLevel or rebuilding an existing setup",
      "Founders who can't see which channel produces revenue",
      "Sales teams doing manual data entry after every call",
    ],
    deliverables: [
      "CRM setup in GoHighLevel, HubSpot, Salesforce or Pipedrive",
      "Pipeline stages that match how you actually sell",
      "Automated stage updates, tasks and reminders",
      "Calendar, inbox and form integrations",
      "Source-to-revenue attribution",
      "Monthly reporting and review",
    ],
    timeframe: "Month 2 onward, or as a standalone build",
    steps: [
      {
        title: "Review your pipeline",
        body: "We look at how deals move today, what data you have and where it goes missing, then design the stages and fields together with you.",
      },
      {
        title: "Set up and migrate",
        body: "We configure the CRM, clean and import your existing contacts and deals, and connect your forms, calendar and inbox.",
      },
      {
        title: "Automate",
        body: "Stage updates, tasks, reminders and no-show follow-ups run automatically, and every deal is tagged with the source it came from.",
      },
      {
        title: "Report and train",
        body: "You get a pipeline report you can plan against, a monthly review, and training so your team uses the system every day.",
      },
    ],
    why: [
      {
        title: "Updated without manual entry",
        body: "Calls, replies and bookings update the CRM on their own, so the data stays accurate.",
      },
      {
        title: "See what produces revenue",
        body: "Source-to-revenue attribution shows which campaigns lead to signed deals, not just leads.",
      },
      {
        title: "A system you own",
        body: "The CRM and every automation live in your account, documented and handed over.",
      },
    ],
    proof: { caseStudy: "northbeam" },
    faqs: [
      {
        q: "Should we use GoHighLevel or HubSpot?",
        a: "It depends on your team and how you sell. GoHighLevel combines CRM, booking and messaging in one platform; HubSpot and Salesforce suit larger sales teams. We recommend one on the call based on your process, not on a preference of ours.",
      },
      {
        q: "Can you fix our existing CRM instead of replacing it?",
        a: "Yes. If your current CRM fits, we clean it up, restructure the pipeline and automate it. We only recommend switching when the current tool is holding you back.",
      },
      {
        q: "Will you migrate our existing data?",
        a: "Yes. Contacts, companies and open deals are cleaned and imported as part of the setup, so nothing is lost.",
      },
      {
        q: "Can we buy CRM setup without the lead generation?",
        a: "Yes. CRM setup is part of the Growth and Scale packages and can also be scoped as a standalone build. Ask on the call.",
      },
    ],
  },
  {
    slug: "meta-ads-lead-generation",
    label: "Meta ads lead generation",
    title: "Meta Ads Lead Generation for B2B Companies",
    description:
      "Meta Ads lead generation for B2B: offer, creative, lead forms and landing pages, with AI qualification and weekly lead-quality reports.",
    h1: "Meta ads lead generation for B2B",
    outcome: "Facebook and Instagram campaigns that bring in buyers who fit, measured by booked calls.",
    intro: [
      "Meta Ads can produce B2B leads at a reasonable cost, but cheap leads are easy and qualified leads are not. Zolvert builds Meta campaigns around one offer your buyers want, then connects them to AI qualification and booking, so you judge the campaigns by booked calls instead of cost per lead.",
      "You keep control of the advertising budget and pay Meta directly. We handle the offer, creative, lead forms, landing pages and optimisation, and report lead quality every week.",
    ],
    diagram: "acquire",
    whoFor: [
      "B2B companies whose buyers are reachable on Facebook and Instagram",
      "Teams that tried Meta Ads and got cheap but poor-quality leads",
      "Companies that want to test lead quality before a bigger commitment",
      "Teams with no in-house paid social specialist",
    ],
    deliverables: [
      "Offer and creative built for your buyers",
      "Meta lead forms and landing pages",
      "Campaign setup, management and optimisation",
      "Pixel and conversion tracking through to booked calls",
      "AI qualification and booking for every lead",
      "Weekly performance and lead-quality reporting",
    ],
    timeframe: "First campaigns live in 2–3 weeks",
    steps: [
      {
        title: "Offer and audience",
        body: "We agree the offer, the buyers to reach and what a qualified lead looks like, then work back from your target cost per booked call to a starting budget.",
      },
      {
        title: "Creative and forms",
        body: "We produce the ads, lead forms and landing pages, and set up tracking so every lead can be followed through to a booked call.",
      },
      {
        title: "Launch and qualify",
        body: "Campaigns go live, and every lead is scored and followed up automatically, so qualified buyers book while they are still interested.",
      },
      {
        title: "Optimise",
        body: "Each week we move budget towards the ads and audiences that produce booked calls, and report what changed and why.",
      },
    ],
    why: [
      {
        title: "Judged on booked calls",
        body: "Campaigns are optimised on qualified leads and booked calls, not on the cheapest possible lead.",
      },
      {
        title: "No markup on media",
        body: "You pay Meta directly and control the budget. Our fee is separate and shown in our pricing.",
      },
      {
        title: "Try it before a management fee",
        body: "The Performance package has no upfront fee: you cover the ad budget and judge lead quality first.",
      },
    ],
    proof: { placeholder: "[ADD REAL RESULT HERE: a Meta Ads result, e.g. client, period, leads and booked calls]" },
    faqs: [
      {
        q: "Do Meta Ads work for B2B?",
        a: "They can, when the offer is right and leads are qualified before your team spends time on them. We set up qualification and booking from day one, so you judge the channel on booked calls.",
      },
      {
        q: "What ad budget do we need?",
        a: "It depends on your market and the value of a customer. On the call we work back from your target cost per booked call and recommend a starting budget, so you know the number before anything goes live.",
      },
      {
        q: "Who owns the ad account?",
        a: "You do. Campaigns run in your Meta Business account, you pay Meta directly, and everything stays with you.",
      },
      {
        q: "How do we know the leads are any good?",
        a: "Every lead is scored against your ideal client when it arrives, and weekly reports show how many were qualified and how many booked a call.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
