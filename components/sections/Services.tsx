import { services } from "@/lib/site";
import type { IconName } from "@/components/ui/icons";
import { Icon } from "@/components/ui/icons";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { BadgePill } from "@/components/ui/BadgePill";
import { Reveal } from "@/components/ui/Reveal";

export function Services() {
  return (
    <section id="services" className="bg-canvas py-16 sm:py-24">
      <Container>
        <SectionHead
          eyebrow={<BadgePill>What we do</BadgePill>}
          title={
            <span className="text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-[40px]">
              A complete growth system, not a patchwork of tools
            </span>
          }
          description="Every engagement is engineered around one outcome: more revenue from conversations with real buyers. These are the moving parts."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 60} className="h-full">
              <article className="h-full rounded-md border border-hairline-soft bg-surface-card p-6 sm:p-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-canvas">
                  <Icon name={service.icon as IconName} className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{service.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}