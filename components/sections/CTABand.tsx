import { site, clientWordmarks } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";

export function CTABand() {
  return (
    <section id="book-a-call" className="border-t border-hairline-soft bg-canvas py-16 sm:py-24">
      <Container>
        <div className="flex flex-col items-center gap-6 rounded-md border border-hairline-soft bg-surface-card px-6 py-12 text-center sm:px-12 sm:py-16">
          <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink">
            Ready to turn more conversations into clients?
          </h2>
          <p className="max-w-xl text-[17px] leading-relaxed text-muted">
            {site.tagline}. Tell us where your pipeline stands and we&apos;ll show you the fastest
            path to more booked calls — no obligation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Button href={site.cta.primary.href}>{site.cta.primary.label}</Button>
            <Button href={site.email} variant="secondary">
              <Icon name="arrow-right" className="h-4 w-4" />
              {site.email}
            </Button>
          </div>
          <p className="text-[13px] text-muted-soft">Free 30-minute call · No commitment</p>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-5 border-t border-hairline-soft pt-10">
          <p className="text-sm text-muted-soft">Trusted by teams building their demand engine</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {clientWordmarks.map((name) => (
              <li
                key={name}
                className="text-[15px] font-semibold tracking-tight text-muted-soft"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}