import { capabilities, integrations } from "@/lib/site";
import type { IconName } from "@/components/ui/icons";
import { Icon } from "@/components/ui/icons";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { BadgePill } from "@/components/ui/BadgePill";
import { Reveal } from "@/components/ui/Reveal";

const statusTone: Record<string, string> = {
  auto: "bg-badge-violet/15 text-ink",
  confirmed: "bg-success/15 text-ink",
  qualified: "bg-success/15 text-ink",
  sequenced: "bg-badge-orange/15 text-ink",
  queued: "bg-badge-pink/15 text-ink",
  live: "bg-success/15 text-ink",
  sent: "bg-badge-violet/15 text-ink",
  done: "bg-badge-emerald/15 text-ink",
};

export function Capabilities() {
  return (
    <section id="capabilities" className="border-t border-hairline-soft bg-canvas py-16 sm:py-24">
      <Container>
        <SectionHead
          eyebrow={<BadgePill>Capabilities</BadgePill>}
          title={
            <span className="text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-[40px]">
              The engine behind the pipeline
            </span>
          }
          description="Product-level systems that run continuously — qualifying, following up, and reporting while you focus on the conversation."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, index) => (
            <Reveal key={cap.title} delay={index * 70} className="h-full">
              <div className="flex h-full flex-col rounded-md border border-hairline bg-canvas p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-canvas">
                    <Icon name={cap.icon as IconName} className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-muted">{cap.eyebrow}</p>
                    <h3 className="text-lg font-semibold text-ink">{cap.title}</h3>
                  </div>
                </div>
                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {cap.rows.map((row) => (
                    <li key={row.label} className="flex items-center justify-between gap-3">
                      <span className="truncate text-sm text-body">{row.label}</span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12px] font-medium ${
                          statusTone[row.note] ?? "bg-surface-card text-ink"
                        }`}
                      >
                        {row.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-12 border-t border-hairline-soft pt-8">
            <p className="text-center text-sm text-muted">Plugs into the stack you already run</p>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {integrations.map((integration) => (
                <li
                  key={integration}
                  className="rounded-full border border-hairline bg-canvas px-4 py-1.5 text-sm font-medium text-ink"
                >
                  {integration}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}