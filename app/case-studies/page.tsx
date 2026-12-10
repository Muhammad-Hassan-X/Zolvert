import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { verified } from "@/content/proof";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/Section";
import { Icon } from "@/components/ui/icons";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";

export const metadata: Metadata = pageMetadata({
  path: "/case-studies",
  title: "Case Studies — B2B Lead Generation & Automation Results",
  description: `Lead generation and automation systems ${site.name} has built for B2B companies, with the numbers behind them.`,
});

export default function CaseStudiesPage() {
  const studies = verified.caseStudies;
  return (
    <section className="bg-canvas">
      <Container className="pb-[72px] pt-12 lg:pb-28 lg:pt-20">
        <Breadcrumbs trail={[{ name: "Case studies", path: "/case-studies" }]} className="-mt-4 mb-4 lg:-mt-10" />
        <SectionLabel number="00">Case studies</SectionLabel>
        <h1 className="display mt-5 max-w-4xl text-balance text-[clamp(2.75rem,6vw,5.5rem)] text-ink">
          Systems we&apos;ve built, and what they changed.
        </h1>
        {studies.length === 0 ? (
          <p className="mt-12 text-muted">Case studies coming soon.</p>
        ) : (
          <ul className="mt-16 border-t border-ink">
            {studies.map((study, i) => (
              <li key={study.slug} className="border-b border-hairline">
                <a href={`/case-studies/${study.slug}`} className="group grid grid-cols-12 items-baseline gap-x-6 gap-y-2 py-8">
                  <span className="col-span-12 font-mono text-[13px] text-muted sm:col-span-1">0{i + 1}</span>
                  <span className="col-span-12 sm:col-span-4">
                    <span className="display block text-[28px] text-ink group-hover:underline">{study.company}</span>
                    <span className="mt-1 block text-[14px] text-muted">{study.industry}</span>
                  </span>
                  <span className="col-span-12 sm:col-span-5">
                    <span className="display block text-[34px] text-ink">{study.metricValue}</span>
                    <span className="block text-[15px] text-body">{study.metricLabel}</span>
                  </span>
                  <Icon name="arrow-right" className="col-span-2 hidden h-5 w-5 justify-self-end text-ink sm:block" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
