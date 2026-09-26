import { steps } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { BadgePill } from "@/components/ui/BadgePill";
import { Reveal } from "@/components/ui/Reveal";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-hairline-soft bg-surface-soft py-16 sm:py-24">
      <Container>
        <SectionHead
          eyebrow={<BadgePill>How it works</BadgePill>}
          title={
            <span className="text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-[40px]">
              From cold pipeline to booked calendar
            </span>
          }
          description="A proven four-step system that gets your first qualified call on the calendar and keeps compounding from there."
        />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="h-full">
              <Reveal delay={index * 70} className="h-full">
                <div className="h-full rounded-md border border-hairline bg-canvas p-6">
                  <span className="text-sm font-semibold text-muted-soft">
                    Step {index + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}