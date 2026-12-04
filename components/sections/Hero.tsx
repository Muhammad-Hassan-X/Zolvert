import { site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { BadgePill } from "@/components/ui/BadgePill";
import { Container } from "@/components/ui/Container";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { Reveal } from "@/components/ui/Reveal";

const pipelineStages = [
  { label: "New inbound", count: 42, width: "w-[88%]", tone: "bg-surface-strong" },
  { label: "AI-qualified", count: 27, width: "w-[64%]", tone: "bg-ink" },
  { label: "Booked calls", count: 11, width: "w-[30%]", tone: "bg-success" },
] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-hairline-soft bg-canvas">
      <Container className="grid items-center gap-12 pb-16 pt-12 sm:pb-24 sm:pt-14 lg:grid-cols-12 lg:gap-4 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex flex-col items-start gap-6">
            <BadgePill tone="emerald">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              B2B growth partner
            </BadgePill>
            <h1 className="mt-1 max-w-xl text-balance text-5xl font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[64px]">
              More qualified leads, more booked calls, more clients.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              {site.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button href={site.cta.primary.href}>{site.cta.primary.label}</Button>
              <Button href={site.cta.secondary.href} variant="secondary">
                {site.cta.secondary.label}
              </Button>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-hairline-soft pt-6 text-sm text-muted">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-success" />
                First campaigns live in 2–3 weeks
              </span>
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ink" />
                No headcount required
              </span>
            </div>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <Reveal delay={150} className="h-full">
          <div className="pointer-events-none absolute -inset-x-4 -top-10 -bottom-8 sm:-inset-x-6 lg:-inset-x-10">
            <HeroVisual />
          </div>
          <div className="relative mx-auto mb-4 max-w-sm rounded-xl border border-hairline bg-canvas p-5 shadow-[0_4px_12px_rgba(0,0,0,0.08)] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-muted">Lead pipeline</p>
                <p className="mt-0.5 text-[18px] font-semibold tracking-[-0.01em] text-ink">
                  {pipelineStages.reduce((sum, s) => sum + s.count, 0)} this week
                </p>
              </div>
              <BadgePill tone="success">
                <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                Live sync
              </BadgePill>
            </div>
            <div className="mt-5 space-y-4">
              {pipelineStages.map((stage) => (
                <div key={stage.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">{stage.label}</span>
                    <span className="font-medium text-ink">{stage.count}</span>
                  </div>
                  <div
                    aria-hidden="true"
                    role="presentation"
                    className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-card"
                  >
                    <div className={`h-full rounded-full ${stage.width} ${stage.tone}`} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-hairline-soft pt-4">
              <p className="flex items-center gap-2 text-[13px] text-muted">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-badge-violet" />
                AI outreach running
                <span className="rounded-full bg-surface-card px-2 py-0.5 font-medium text-ink">
                  14 follow-ups queued
                </span>
              </p>
            </div>
          </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}