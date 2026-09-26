import { outcomes } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { BadgePill } from "@/components/ui/BadgePill";
import { Reveal } from "@/components/ui/Reveal";

export function Outcomes() {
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
          description="Not vanity metrics. The numbers below reflect average outcomes across active accounts and are shared as directional targets when you start."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((outcome, index) => (
            <Reveal key={outcome.label} delay={index * 70} className="h-full">
              <div className="flex h-full flex-col gap-1 rounded-md border border-hairline bg-canvas p-6">
                <span className="text-[28px] font-semibold tracking-[-0.01em] text-ink">
                  {outcome.value}
                </span>
                <span className="text-[16px] font-medium text-ink">{outcome.label}</span>
                <span className="text-sm leading-relaxed text-muted-soft">{outcome.note}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}