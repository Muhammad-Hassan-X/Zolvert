import { deliveryPromise, timeline } from "@/lib/site";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { TimelineProgress } from "@/components/ui/TimelineProgress";

export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="paper">
      <SectionHeader
        number="03"
        label="Process"
        title="From kickoff to booked calls in three weeks."
        intro={
          <p>
            {deliveryPromise}. Here is who does what at each step, so you know exactly what we need
            from you and when.
          </p>
        }
      />

      <div className="relative mt-16 lg:mt-24">
        {/* Rails: horizontal on desktop, vertical on mobile. */}
        <div aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden h-px bg-hairline lg:block" />
        <TimelineProgress axis="x" className="absolute left-0 right-0 top-[7px] hidden h-px lg:block" />
        <div aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-hairline lg:hidden" />
        <TimelineProgress axis="y" className="absolute bottom-0 left-[7px] top-0 w-px lg:hidden" />

        <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
          {timeline.map((step, i) => (
            <li key={step.title} className="relative pl-10 lg:pl-0 lg:pt-12">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-[15px] w-[15px] border border-ink bg-canvas lg:top-0"
              />
              <Reveal index={i}>
                <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-muted">{step.when}</p>
                <h3 className="display mt-2 text-[28px] text-ink">{step.title}</h3>
                <dl className="mt-5 space-y-4 text-[15px]">
                  <div>
                    <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink">Zolvert</dt>
                    <dd className="mt-1 text-body">{step.zolvert}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink">You</dt>
                    <dd className="mt-1 text-muted">{step.client}</dd>
                  </div>
                </dl>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
