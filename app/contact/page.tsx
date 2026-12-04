import type { Metadata } from "next";
import { site, social } from "@/lib/site";
import { faqJsonLd, LOGO_URL, pageMetadata, SAME_AS } from "@/lib/seo";
import { jsonLdScript } from "@/lib/jsonld";
import type { IconName } from "@/components/ui/icons";
import { Icon } from "@/components/ui/icons";
import { Section, SectionLabel } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FaqList, PageHero, ServiceLinks, StepList } from "@/components/pages/blocks";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Zolvert — Email or Book a Call",
  absoluteTitle: true,
  description:
    "Contact Zolvert about B2B lead generation and AI sales automation. Email contact@zolvert.com or book a 30-minute call with the founder.",
});

const steps = [
  {
    title: "Get in touch",
    body: "Book a call at a time that suits you, or email us a few lines about your company and what you sell.",
  },
  {
    title: "Intro call",
    body: "On the call we look at your offer, your buyers and your current pipeline, and whether we're a fit.",
  },
  {
    title: "Proposal",
    body: "If it makes sense, you get a written plan: what we'd build, the timeline, the fee and a recommended ad budget.",
  },
  {
    title: "Kickoff",
    body: "A one-hour kickoff call and access to your platforms. First campaigns go live within 2–3 weeks.",
  },
];

const faqs = [
  {
    q: "Who reads my email?",
    a: "The founder. Every enquiry is read and answered personally, not by a ticket queue or a junior team.",
  },
  {
    q: "What happens on the first call?",
    a: "It takes 30 minutes with the founder. We look at your offer, your buyers and your current pipeline, and tell you honestly whether a system like ours would pay off for you.",
  },
  {
    q: "What should I prepare for the call?",
    a: "Nothing formal. It helps to know what you sell, who your best clients are, and roughly how you get new clients today.",
  },
];

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${site.url}/contact`,
  mainEntity: {
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    logo: LOGO_URL,
    email: site.email,
    sameAs: SAME_AS,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      url: site.bookingUrl,
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(contactJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(faqs)) }} />

      <PageHero label="Contact" title="Talk to Zolvert.">
        <p className="mt-6 max-w-xl text-[18px] text-body">
          Questions about lead generation, outreach, AI automation or your CRM? Email us or book a
          call with the founder. Every enquiry is answered by a person, not a ticket queue.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-base border border-hairline bg-surface p-6">
            <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-muted">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-flex min-h-11 items-center text-[20px] font-medium text-ink underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
            <p className="mt-2 text-[15px] text-muted">For questions, proposals and partnerships.</p>
          </div>
          <div className="rounded-base border border-hairline bg-surface p-6">
            <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-muted">Book a call</p>
            <p className="mt-3 text-[15px] text-muted">Pick a time for 30 minutes with the founder.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button href="/#book-a-call">{site.cta.primary.label}</Button>
              <Button href={site.bookingUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
                Open in Cal.com
                <span className="sr-only">(opens in a new tab)</span>
              </Button>
            </div>
          </div>
        </div>
      </PageHero>

      <Section tone="white" aria-labelledby="next-title">
        <SectionLabel number="01">How it works</SectionLabel>
        <h2 id="next-title" className="display mt-5 max-w-3xl text-balance text-[2.25rem] text-ink sm:text-5xl">
          What happens after you get in touch.
        </h2>
        <StepList steps={steps} />
      </Section>

      <Section tone="paper" aria-labelledby="faq-title">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <SectionLabel number="02">FAQ</SectionLabel>
            <h2 id="faq-title" className="display mt-5 text-balance text-[2.25rem] text-ink sm:text-5xl">
              Before you get in touch.
            </h2>
            <p className="mt-6 text-muted">Follow us:</p>
            <ul className="-ml-3 mt-2 flex flex-wrap">
              {social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.label} (opens in a new tab)`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-base text-muted transition-colors duration-150 hover:text-ink"
                  >
                    <Icon name={item.icon as IconName} className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </Section>

      <Section tone="white" aria-labelledby="services-title">
        <SectionLabel number="03">Services</SectionLabel>
        <h2 id="services-title" className="display mt-5 max-w-3xl text-balance text-[2.25rem] text-ink sm:text-5xl">
          What we can help with.
        </h2>
        <ServiceLinks />
      </Section>
    </>
  );
}
