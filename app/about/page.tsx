import type { Metadata } from "next";
import { deliveryPromise, founder, site, timeline } from "@/lib/site";
import { faqJsonLd, LOGO_URL, pageMetadata, SAME_AS } from "@/lib/seo";
import { jsonLdScript } from "@/lib/jsonld";
import { FaqList, ServiceLinks, StepList } from "@/components/pages/blocks";
import { Container } from "@/components/ui/Container";
import { Section, SectionLabel } from "@/components/ui/Section";
import { FounderPhoto } from "@/components/ui/FounderPhoto";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Zolvert — B2B Lead Generation & Automation Agency",
  absoluteTitle: true,
  description: `Why ${site.name} builds complete lead generation and automation systems instead of isolated workflows, and who builds them.`,
});

const faqs = [
  {
    q: "Who will we work with?",
    a: "The founder. Every engagement is scoped, built and reviewed with the founder directly, with no hand-off to a junior team you never meet.",
  },
  {
    q: "What kind of companies does Zolvert work with?",
    a: "B2B companies with a considered sale, such as software, consulting and professional services, where one new client is worth enough to justify a proper acquisition system.",
  },
  {
    q: "What happens if we stop working together?",
    a: "You keep everything. Accounts, ads, automations and data live in your business, and the system is documented so your team can run it.",
  },
];

const principles = [
  {
    title: "One system, not a stack of parts",
    body: "Ads, follow-up, booking and the CRM are designed together, so a lead never waits in a gap between tools.",
  },
  {
    title: "Measured from click to booked call",
    body: "Every stage is tracked, so decisions about budget and copy are made on booked calls, not on clicks.",
  },
  {
    title: "Yours to keep",
    body: "Accounts, ads and automations live in your business. The system is documented and handed over.",
  },
];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${site.url}/about`,
  mainEntity: {
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.role,
    ...(founder.photo ? { image: `${site.url}${founder.photo}` } : {}),
    worksFor: { "@type": "Organization", name: site.name, url: site.url, logo: LOGO_URL, sameAs: SAME_AS },
    sameAs: [founder.linkedin],
  },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(personJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(faqs)) }} />

      <section className="bg-canvas">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-12 pb-[72px] pt-12 lg:pb-28 lg:pt-20">
          <div className="col-span-12 lg:col-span-7">
            <SectionLabel number="00">About</SectionLabel>
            <h1 className="display mt-5 text-balance text-[clamp(2.75rem,6vw,5.5rem)] text-ink">
              Complete systems, not isolated workflows.
            </h1>
            <div className="mt-8 max-w-xl space-y-5 text-[18px] text-body">
              {founder.why.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="col-span-12 sm:col-span-8 lg:col-span-4 lg:col-start-9">
            <FounderPhoto className="w-full max-w-[200px] sm:max-w-[240px]" sizes="240px" />
            <p className="mt-4 font-medium text-ink">{founder.name}</p>
            <p className="text-[15px] text-muted">{founder.role}</p>
            <p className="mt-4 text-[15px] text-body">{founder.bio}</p>
            <a
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 text-[15px] text-ink underline-offset-4 hover:underline"
            >
              <Icon name="linkedin" className="h-4 w-4" />
              Connect on LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </Container>
      </section>

      <Section tone="white" aria-labelledby="principles-title">
        <SectionLabel number="01">How we work</SectionLabel>
        <h2 id="principles-title" className="display mt-5 max-w-3xl text-balance text-[2.25rem] text-ink sm:text-5xl">
          Three rules every engagement follows.
        </h2>
        <ol className="mt-14 grid border-t border-ink lg:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.title} className="border-b border-hairline py-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <p className="font-mono text-[13px] text-muted">0{i + 1}</p>
              <h3 className="display mt-3 text-[24px] text-ink">{p.title}</h3>
              <p className="mt-3 text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="paper" aria-labelledby="engagement-title">
        <SectionLabel number="02">How an engagement runs</SectionLabel>
        <h2 id="engagement-title" className="display mt-5 max-w-3xl text-balance text-[2.25rem] text-ink sm:text-5xl">
          {deliveryPromise}.
        </h2>
        <StepList steps={timeline.map((t) => ({ title: `${t.when}: ${t.title}`, body: t.zolvert }))} />
      </Section>

      <Section tone="white" aria-labelledby="about-faq-title">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <SectionLabel number="03">FAQ</SectionLabel>
            <h2 id="about-faq-title" className="display mt-5 text-balance text-[2.25rem] text-ink sm:text-5xl">
              Working with Zolvert.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="what-title">
        <SectionLabel number="04">What we build</SectionLabel>
        <h2 id="what-title" className="display mt-5 max-w-3xl text-balance text-[2.25rem] text-ink sm:text-5xl">
          Services
        </h2>
        <ServiceLinks />
        <div className="mt-12 flex flex-wrap gap-3">
          <Button href="/#book-a-call" size="lg">
            {site.cta.primary.label}
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Contact
          </Button>
        </div>
      </Section>
    </>
  );
}
