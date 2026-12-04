import { hero, site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroVisual } from "@/components/hero/HeroVisual";

export function Hero() {
  return (
    <section id="top" className="bg-canvas">
      <Container className="grid grid-cols-12 items-center gap-x-6 gap-y-14 pb-[72px] pt-10 sm:pt-14 lg:pb-28 lg:pt-16">
        <div className="col-span-12 lg:col-span-6">
          <h1 className="display hero-rise text-balance text-[clamp(2.75rem,6vw,6rem)] leading-[1.0] text-ink">
            {hero.title}
          </h1>
          <p
            className="hero-fade mt-7 max-w-xl text-[18px] leading-[1.6] text-body lg:text-[19px]"
            style={{ ["--hero-delay" as string]: "120ms" }}
          >
            {hero.subline}
          </p>
          <div
            className="hero-fade mt-9 flex flex-wrap items-center gap-3"
            style={{ ["--hero-delay" as string]: "200ms" }}
          >
            <Button href={site.cta.primary.href} size="lg">
              {site.cta.primary.label}
            </Button>
            <Button href={site.cta.secondary.href} variant="secondary" size="lg">
              {site.cta.secondary.label}
            </Button>
          </div>
          <ul
            className="hero-fade mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-hairline pt-6 font-mono text-[13px] text-muted"
            style={{ ["--hero-delay" as string]: "280ms" }}
          >
            {hero.chips.map((chip) => (
              <li key={chip} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1 w-1 bg-ink" />
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="hero-fade col-span-12 lg:col-span-6"
          style={{ ["--hero-delay" as string]: "160ms" }}
        >
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
