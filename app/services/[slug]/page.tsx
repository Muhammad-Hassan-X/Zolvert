import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { getService, services } from "@/lib/services";
import { faqJsonLd, LOGO_URL, pageMetadata } from "@/lib/seo";
import { jsonLdScript } from "@/lib/jsonld";
import { verified } from "@/content/proof";
import { Section, SectionLabel } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { PillarDiagram } from "@/components/services/PillarDiagram";
import { FaqList, PageHero, Placeholder, ServiceLinks, StepList } from "@/components/pages/blocks";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ path: `/services/${service.slug}`, title: service.title, description: service.description });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const url = `${site.url}/services/${service.slug}`;
  const caseStudy =
    "caseStudy" in service.proof
      ? verified.caseStudies.find((c) => c.slug === (service.proof as { caseStudy: string }).caseStudy)
      : undefined;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.label,
    serviceType: service.label,
    description: service.description,
    url,
    provider: { "@type": "ProfessionalService", name: site.name, url: site.url, logo: LOGO_URL },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.label,
      itemListElement: service.deliverables.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d } })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      { "@type": "ListItem", position: 3, name: service.label, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(service.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd) }} />

      <PageHero
        label="Services"
        title={service.h1}
        aside={
          <div data-active="true">
            <PillarDiagram kind={service.diagram} title={`${service.label}: how it connects`} />
          </div>
        }
      >
        <p className="mt-6 text-[22px] font-medium text-body">{service.outcome}</p>
        <div className="mt-6 max-w-xl space-y-5 text-[18px] text-body">
          {service.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/#book-a-call" size="lg">
            {site.cta.primary.label}
          </Button>
          <Button href="/#packages" variant="secondary" size="lg">
            See pricing
          </Button>
        </div>
      </PageHero>

      <Section tone="white" aria-labelledby="fit-title">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel number="01">Who it&apos;s for</SectionLabel>
            <h2 id="fit-title" className="display mt-5 text-[2rem] text-ink sm:text-[2.5rem]">
              A good fit if you are
            </h2>
            <ul className="mt-8 space-y-4">
              {service.whoFor.map((item) => (
                <li key={item} className="flex gap-3 text-[17px] text-body">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <SectionLabel number="02">What&apos;s included</SectionLabel>
            <h2 id="included-title" className="display mt-5 text-[2rem] text-ink sm:text-[2.5rem]">
              Deliverables
            </h2>
            <ol className="mt-8 border-t border-ink">
              {service.deliverables.map((d, i) => (
                <li key={d} className="flex gap-6 border-b border-hairline py-5 text-[17px] text-ink">
                  <span className="font-mono text-[13px] leading-[1.9] text-muted">0{i + 1}</span>
                  {d}
                </li>
              ))}
            </ol>
            <p className="mt-5 font-mono text-[13px] text-ink">
              <span className="text-muted">Timeframe · </span>
              {service.timeframe}
            </p>
          </div>
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="how-title">
        <SectionLabel number="03">How it works</SectionLabel>
        <h2 id="how-title" className="display mt-5 max-w-3xl text-balance text-[2.25rem] text-ink sm:text-5xl">
          From kickoff to booked calls in four steps.
        </h2>
        <StepList steps={service.steps} />
      </Section>

      <Section tone="white" aria-labelledby="why-title">
        <SectionLabel number="04">Why it works</SectionLabel>
        <h2 id="why-title" className="display mt-5 max-w-3xl text-balance text-[2.25rem] text-ink sm:text-5xl">
          Built as part of one system you own.
        </h2>
        <ul className="mt-12 grid border-t border-ink lg:grid-cols-3">
          {service.why.map((item) => (
            <li key={item.title} className="border-b border-hairline py-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <h3 className="display text-[22px] text-ink">{item.title}</h3>
              <p className="mt-3 text-muted">{item.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14">
          <SectionLabel number="05">Result</SectionLabel>
          <div className="mt-5">
            {caseStudy ? (
              <a
                href={`/case-studies/${caseStudy.slug}`}
                className="group block rounded-base border border-hairline bg-canvas p-6 transition-colors duration-150 hover:border-ink lg:p-8"
              >
                <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-muted">
                  {caseStudy.company} · {caseStudy.industry}
                </p>
                <p className="display mt-3 text-[2rem] text-ink sm:text-[2.5rem]">
                  {caseStudy.metricValue} <span className="text-[0.6em]">{caseStudy.metricLabel}</span>
                </p>
                <p className="mt-3 max-w-2xl text-muted">{caseStudy.problem}</p>
                <span className="mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-ink group-hover:underline">
                  Read the case study
                  <Icon name="arrow-right" className="h-4 w-4" />
                </span>
              </a>
            ) : "placeholder" in service.proof ? (
              <Placeholder>{service.proof.placeholder}</Placeholder>
            ) : null}
          </div>
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="faq-title">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <SectionLabel number="06">FAQ</SectionLabel>
            <h2 id="faq-title" className="display mt-5 text-balance text-[2.25rem] text-ink sm:text-5xl">
              {service.label}: common questions
            </h2>
            <p className="mt-6 max-w-sm text-muted">
              Anything else, ask on the call or email{" "}
              <a href={`mailto:${site.email}`} className="text-ink underline underline-offset-4">
                {site.email}
              </a>
              .
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <FaqList faqs={service.faqs} />
          </div>
        </div>
      </Section>

      <Section tone="white" aria-labelledby="related-title">
        <SectionLabel number="07">Other services</SectionLabel>
        <h2 id="related-title" className="display mt-5 max-w-3xl text-balance text-[2.25rem] text-ink sm:text-5xl">
          Works best connected.
        </h2>
        <ServiceLinks exclude={service.slug} />
      </Section>
    </>
  );
}
