import { verified } from "@/content/proof";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { BadgePill } from "@/components/ui/BadgePill";
import { Reveal } from "@/components/ui/Reveal";

export function CaseStudies() {
  // Only confirmed case studies are shown (see content/proof.ts).
  const caseStudies = verified.caseStudies;
  if (caseStudies.length === 0) return null;

  return (
    <section id="case-studies" className="border-t border-hairline-soft bg-canvas py-16 sm:py-24">
      <Container>
        <SectionHead
          eyebrow={<BadgePill>Case studies</BadgePill>}
          title={
            <span className="text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-[40px]">
              Real systems, real numbers
            </span>
          }
          description="A look inside the campaigns and automations we run."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {caseStudies.map((study, index) => (
            <Reveal key={study.company} delay={index * 70} className="h-full">
              <article className="flex h-full flex-col rounded-md border border-hairline bg-surface-card p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-[15px] font-semibold tracking-[0.12em] text-ink">
                    {study.company}
                  </h3>
                  <span className="text-[13px] font-medium text-muted-soft">{study.industry}</span>
                </div>
                <div className="mt-6 flex flex-col gap-1">
                  <span className="text-[34px] font-semibold tracking-[-0.02em] text-ink">
                    {study.metricValue}
                  </span>
                  <span className="text-[16px] font-medium text-ink">{study.metricLabel}</span>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{study.summary}</p>
                {study.quote ? (
                  <blockquote className="mt-6 border-l-2 border-ink pl-4 text-[15px] italic leading-relaxed text-body">
                    &ldquo;{study.quote}&rdquo;
                  </blockquote>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
