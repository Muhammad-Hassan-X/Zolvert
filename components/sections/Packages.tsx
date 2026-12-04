import { packages } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Packages() {
  return (
    <Section id="packages" tone="white">
      <SectionHeader
        number="06"
        label="Pricing"
        title="Start small, or have the whole system built."
        intro={
          <p>
            Advertising budget is always separate and paid by you directly to the platforms, with no
            markup.
          </p>
        }
      />

      {/* Mobile: swipeable row with snap points. Desktop: three columns. */}
      <div className="-mx-5 mt-14 sm:-mx-8 lg:mx-0 lg:mt-20">
        <ul
          aria-label="Packages"
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-8 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0"
        >
          {packages.map((pkg, i) => (
            <Reveal
              as="li"
              key={pkg.name}
              index={i}
              className="w-[85%] max-w-[380px] shrink-0 snap-center sm:w-[60%] lg:w-auto lg:max-w-none"
            >
              <article
                aria-labelledby={`pkg-${i}`}
                className={cn(
                  "flex h-full flex-col rounded-base p-6 sm:p-8",
                  pkg.featured ? "system-band on-system" : "border border-hairline-strong bg-canvas"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 id={`pkg-${i}`} className="display text-[26px]">
                    {pkg.name}
                  </h3>
                  {pkg.featured ? (
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-on-system-muted">
                      Most chosen
                    </span>
                  ) : null}
                </div>
                <p className={cn("mt-2 text-[15px]", pkg.featured ? "text-on-system-muted" : "text-muted")}>
                  {pkg.tagline}
                </p>

                <p className="display mt-8 text-[40px] leading-none">{pkg.price}</p>
                <p className={cn("mt-2 text-[14px]", pkg.featured ? "text-on-system-muted" : "text-muted")}>
                  {pkg.priceNote}
                </p>

                <dl className={cn("mt-8 space-y-3 border-t pt-6 text-[14px]", pkg.featured ? "border-system-line" : "border-hairline")}>
                  <div>
                    <dt className={cn("font-mono text-[11px] uppercase tracking-[0.08em]", pkg.featured ? "text-on-system-muted" : "text-muted")}>
                      Best for
                    </dt>
                    <dd className="mt-1">{pkg.bestFor}</dd>
                  </div>
                  <div>
                    <dt className={cn("font-mono text-[11px] uppercase tracking-[0.08em]", pkg.featured ? "text-on-system-muted" : "text-muted")}>
                      Term
                    </dt>
                    <dd className="mt-1">{pkg.minTerm}</dd>
                  </div>
                </dl>

                <ul className={cn("mt-6 flex-1 space-y-2.5 border-t pt-6 text-[15px]", pkg.featured ? "border-system-line" : "border-hairline")}>
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className={cn("mt-[0.7em] h-px w-3 shrink-0", pkg.featured ? "bg-on-system" : "bg-ink")}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  href={pkg.cta.href}
                  variant={pkg.featured ? "light" : "primary"}
                  size="lg"
                  className="mt-8 w-full"
                >
                  {pkg.cta.label}
                </Button>
              </article>
            </Reveal>
          ))}
        </ul>
        <p className="mt-3 px-5 font-mono text-[12px] text-muted sm:px-8 lg:hidden" aria-hidden="true">
          Swipe to compare →
        </p>
      </div>
    </Section>
  );
}
