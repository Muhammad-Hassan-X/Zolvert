import { packages } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { BadgePill } from "@/components/ui/BadgePill";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

export function Packages() {
  return (
    <section id="packages" className="border-t border-hairline-soft bg-surface-soft py-16 sm:py-24">
      <Container>
        <SectionHead
          eyebrow={<BadgePill>Packages</BadgePill>}
          title={
            <span className="text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-[40px]">
              Choose how you want to grow
            </span>
          }
          description="Whether you want to test our performance model, build a consistent lead-generation engine, or have us build the complete system for you — choose the level that fits your business."
        />

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.name} delay={index * 70} className="h-full">
              <article
                className={
                  pkg.featured
                    ? "flex h-full flex-col rounded-lg bg-surface-dark p-6 text-on-dark sm:p-8"
                    : "flex h-full flex-col rounded-lg border border-hairline bg-canvas p-6 text-ink sm:p-8"
                }
              >
                {pkg.featured ? (
                  <BadgePill tone="dark" className="mb-4 self-start bg-surface-dark-elevated">
                    Most popular
                  </BadgePill>
                ) : null}

                <h3 className="text-[22px] font-semibold tracking-[-0.01em]">
                  {pkg.name}
                </h3>
                <p className={pkg.featured ? "mt-2 text-sm leading-relaxed text-on-dark-soft" : "mt-2 text-sm leading-relaxed text-muted"}>
                  {pkg.tagline}
                </p>

                <div className="mt-6">
                  <p className="text-[28px] font-semibold leading-tight tracking-[-0.01em]">{pkg.price}</p>
                  <p className={pkg.featured ? "mt-1 text-[13px] font-medium text-on-dark-soft" : "mt-1 text-[13px] font-medium text-muted-soft"}>
                    {pkg.priceNote}
                  </p>
                </div>

                <p className={pkg.featured ? "mt-6 text-[15px] leading-relaxed text-on-dark-soft" : "mt-6 text-[15px] leading-relaxed text-muted"}>
                  {pkg.blurb}
                </p>

                <ul
                  className={
                    pkg.featured
                      ? "mt-6 flex flex-col gap-3 border-t border-surface-dark-elevated pt-6"
                      : "mt-6 flex flex-col gap-3 border-t border-hairline-soft pt-6"
                  }
                >
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[15px] leading-relaxed">
                      <Icon
                        name="check"
                        className={pkg.featured ? "mt-0.5 h-4 w-4 shrink-0 text-on-dark" : "mt-0.5 h-4 w-4 shrink-0 text-ink"}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-1 items-end">
                  <Button
                    href={pkg.cta.href}
                    className={pkg.featured ? "w-full bg-canvas text-ink hover:bg-surface-soft hover:text-ink" : "w-full"}
                  >
                    {pkg.cta.label}
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}