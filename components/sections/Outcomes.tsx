import { verified } from "@/content/proof";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { BadgePill } from "@/components/ui/BadgePill";
import { Reveal } from "@/components/ui/Reveal";

export function Outcomes() {
  // Hidden unless SHOW_RESULTS=true and at least one stat is verified with a source.
  const stats = verified.resultStats;
  if (stats.length === 0) return null;

  return (
    <section id="results" className="border-t border-hairline-soft bg-canvas py-16 sm:py-24">
      <Container>
        <SectionHead
          eyebrow={<BadgePill>Results</BadgePill>}
          title={
            <span className="text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-[40px]">
              Outcomes clients actually feel
            </span>
          }
          description="Measured across active client accounts. The source for each number is listed under it."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((outcome, index) => (
            <Reveal key={outcome.label} delay={index * 70} className="h-full">
              <div className="flex h-full flex-col gap-1 rounded-md border border-hairline bg-canvas p-6">
                <span className="text-[28px] font-semibold tracking-[-0.01em] text-ink">
                  {outcome.value}
                </span>
                <span className="text-[16px] font-medium text-ink">{outcome.label}</span>
                <span className="text-sm leading-relaxed text-muted-soft">{outcome.note}</span>
                <span className="mt-2 text-[13px] text-muted">Source: {outcome.source}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
