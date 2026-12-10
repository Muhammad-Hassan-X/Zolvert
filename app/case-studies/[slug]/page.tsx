import type { Metadata } from "next";
import { OG_IMAGE, ORG_REF, pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { verified } from "@/content/proof";
import { jsonLdScript } from "@/lib/jsonld";
import { Container } from "@/components/ui/Container";
import { Section, SectionLabel } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export const dynamicParams = false;

export function generateStaticParams() {
  return verified.caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = verified.caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  const description = `${study.company}: ${study.metricValue} ${study.metricLabel}. ${study.problem}`;
  return pageMetadata({
    path: `/case-studies/${study.slug}`,
    title: `${study.company} case study — ${study.metricValue} ${study.metricLabel}`,
    description,
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const study = verified.caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${study.company}: ${study.metricValue} ${study.metricLabel}`,
    description: study.problem,
    about: study.industry,
    url: `${site.url}/case-studies/${study.slug}`,
    mainEntityOfPage: `${site.url}/case-studies/${study.slug}`,
    image: `${site.url}${OG_IMAGE.url}`,
    inLanguage: "en",
    // No publish date is stored for case studies, so none is claimed here.
    author: ORG_REF,
    publisher: ORG_REF,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <section className="bg-canvas">
        <Container className="pb-[72px] pt-12 lg:pb-24 lg:pt-20">
          <Breadcrumbs
            trail={[
              { name: "Case studies", path: "/case-studies" },
              { name: study.company, path: `/case-studies/${study.slug}` },
            ]}
            className="-mt-4 lg:-mt-10"
          />
          <p className="mt-2 font-mono text-[13px] uppercase tracking-[0.08em] text-muted">{study.industry}</p>
          <h1 className="display mt-4 text-[clamp(2.75rem,6vw,5.5rem)] text-ink">{study.company}</h1>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 border-t border-ink">
            {study.metrics.map((m) => (
              <div key={m.label} className="border-b border-hairline py-7">
                <dt className="text-[15px] text-muted">{m.label}</dt>
                <dd className="display mt-2 text-[clamp(2.25rem,5vw,4rem)] leading-none text-ink">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section tone="white">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <SectionLabel number="01">The problem</SectionLabel>
            <p className="mt-5 text-[20px] leading-[1.55] text-ink">{study.problem}</p>

            <SectionLabel number="02" className="mt-14">
              The system we built
            </SectionLabel>
            <ol className="mt-5 flex flex-wrap items-center gap-y-3" aria-label="System steps">
              {study.system.map((step, i) => (
                <li key={step} className="flex items-center">
                  <span
                    className={
                      i === study.system.length - 1
                        ? "flex items-center gap-1.5 rounded-base bg-ink px-3 py-2 font-mono text-[13px] text-canvas"
                        : "rounded-base border border-ink px-3 py-2 font-mono text-[13px] text-ink"
                    }
                  >
                    {i === study.system.length - 1 ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" /> : null}
                    {step}
                  </span>
                  {i < study.system.length - 1 ? <span aria-hidden="true" className="mx-2 h-px w-6 bg-ink" /> : null}
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[18px] text-body">{study.built}</p>
          </div>
          {study.quote ? (
            <blockquote className="col-span-12 self-start border-l-2 border-ink pl-6 lg:col-span-4 lg:col-start-9">
              <p className="display text-[26px] leading-snug text-ink">&ldquo;{study.quote}&rdquo;</p>
              <footer className="mt-4 text-[15px] text-muted">{study.company} team</footer>
            </blockquote>
          ) : null}
        </div>
        <div className="mt-16 flex flex-wrap gap-3 border-t border-hairline pt-10">
          <Button href="/#book-a-call" size="lg">
            {site.cta.primary.label}
          </Button>
          <Button href="/case-studies" variant="secondary" size="lg">
            All case studies
          </Button>
        </div>
      </Section>
    </>
  );
}
