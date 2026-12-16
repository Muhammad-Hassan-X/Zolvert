import { tools } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Marquee } from "@/components/ui/Marquee";

// TODO(proof): add one verifiable stat here once its source is confirmed,
// e.g. "2,500+ leads processed across 5 verticals".
const stat: { value: string; label: string } | null = null;

/** Tools Zolvert builds with, directly under the hero, as an endless strip. */
export function CredibilityStrip() {
  return (
    <section aria-label="Tools we build with" className="border-y border-hairline bg-surface">
      <Container className="flex flex-col gap-5 py-7 lg:flex-row lg:items-center lg:gap-10">
        <p className="shrink-0 font-mono text-[12px] uppercase tracking-[0.08em] text-muted">
          Built on the tools you already use
        </p>
        <div className="marquee-fade min-w-0 flex-1">
          <Marquee label="Tools">
            <ul className="flex shrink-0 items-center">
              {tools.map((tool) => (
                <li
                  key={tool}
                  className="flex items-center gap-10 whitespace-nowrap pr-10 text-[18px] font-semibold tracking-[-0.01em] text-body"
                >
                  {tool}
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-hairline-strong" />
                </li>
              ))}
            </ul>
          </Marquee>
        </div>
        {stat ? (
          <p className="shrink-0 lg:ml-auto">
            <span className="display text-[22px] text-ink">{stat.value}</span>{" "}
            <span className="text-[14px] text-muted">{stat.label}</span>
          </p>
        ) : null}
      </Container>
    </section>
  );
}
