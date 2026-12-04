import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deliveryPromise, faqs, pillars, site } from "@/lib/site";
import { jsonLdScript } from "@/lib/jsonld";
import { Container } from "@/components/ui/Container";
import { Section, SectionLabel } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { PillarDiagram } from "@/components/services/PillarDiagram";

export const dynamicParams = false;

export function generateStaticParams() {
  return pillars.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pillar = pillars.find((p) => p.slug === slug);
  if (!pillar) return {};
  return {
    title: `${pillar.name} — ${pillar.outcome.replace(/\.$/, "")}`,
    description: pillar.summary,
    alternates: { canonical: `/services/${pillar.slug}` },
    openGraph: { url: `${site.url}/services/${pillar.slug}`, title: `${pillar.name} — ${site.name}`, description: pillar.summary },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const index = pillars.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const pillar = pillars[index];
  const others = pillars.filter((p) => p.slug !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pillar.name,
    description: pillar.summary,
    url: `${site.url}/services/${pillar.slug}`,
    provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: pillar.name,
      itemListElement: pillar.deliverables.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d } })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <section className="bg-canvas">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-12 pb-[72px] pt-12 lg:pb-28 lg:pt-20">
          <div className="col-span-12 lg:col-span-7">
            <SectionLabel number={`0${index + 1}`}>Services</SectionLabel>
            <h1 className="display mt-5 text-balance text-[clamp(2.75rem,6vw,5.5rem)] text-ink">{pillar.name}</h1>
            <p className="mt-6 text-[22px] font-medium text-body">{pillar.outcome}</p>
            <p className="mt-6 max-w-xl text-[18px] text-body">{pillar.summary}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/#book-a-call" size="lg">
                {site.cta.primary.label}
              </Button>
              <Button href="/#packages" variant="secondary" size="lg">
                See pricing
              </Button>
            </div>
          </div>
          <div className="col-span-12 sm:col-span-8 lg:col-span-4 lg:col-start-9 lg:self-center" data-active="true">
            <PillarDiagram kind={pillar.diagram} title={`${pillar.name}: how it connects`} />
          </div>
        </Container>
      </section>

      <Section tone="white" aria-labelledby="deliverables-title">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <div className="col-span-12 lg:col-span-4">
            <SectionLabel number="01">What you get</SectionLabel>
            <h2 id="deliverables-title" className="display mt-5 text-[2.25rem] text-ink sm:text-5xl">
              Deliverables
            </h2>
            <p className="mt-5 font-mono text-[13px] text-ink">
              <span className="text-muted">Timeframe · </span>
              {pillar.timeframe}
            </p>
          </div>
          <ol className="col-span-12 border-t border-ink lg:col-span-7 lg:col-start-6">
            {pillar.deliverables.map((d, i) => (
              <li key={d} className="flex gap-6 border-b border-hairline py-6 text-[18px] text-ink">
                <span className="font-mono text-[13px] leading-[1.9] text-muted">0{i + 1}</span>
                {d}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="related-title">
        <SectionLabel number="02">The rest of the system</SectionLabel>
        <h2 id="related-title" className="display mt-5 max-w-3xl text-balance text-[2.25rem] text-ink sm:text-5xl">
          Works best connected. {deliveryPromise}.
        </h2>
        <ul className="mt-12 border-t border-ink">
          {others.map((p) => (
            <li key={p.slug} className="border-b border-hairline">
              <a href={`/services/${p.slug}`} className="group grid grid-cols-12 items-baseline gap-x-6 gap-y-1 py-6">
                <span className="display col-span-12 text-[24px] text-ink group-hover:underline sm:col-span-5">{p.name}</span>
                <span className="col-span-12 text-muted sm:col-span-7">{p.outcome}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-muted">
          Questions? Read the <Link href="/#faq" className="text-ink underline underline-offset-4">FAQ</Link> ({faqs.length} answers) or
          email <a href={`mailto:${site.email}`} className="text-ink underline underline-offset-4">{site.email}</a>.
        </p>
      </Section>
    </>
  );
}
