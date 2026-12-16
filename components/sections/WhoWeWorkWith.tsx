import { audiences } from "@/lib/site";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Carousel } from "@/components/ui/Carousel";

/** Who Zolvert works with: one card per buyer type, in a draggable carousel. */
export function WhoWeWorkWith() {
  return (
    <Section id="who-we-work-with" tone="system">
      <SectionHeader
        tone="system"
        number="03"
        label="Who we work with"
        title="Built for B2B companies with a considered sale."
        intro={
          <p>
            One new client has to be worth enough to justify a proper acquisition system. These are the
            teams we build for most often, and what we build first.
          </p>
        }
      />

      <Reveal className="mt-14 lg:mt-20">
        <Carousel label="Who we work with" tone="system" itemClassName="w-[86%] sm:w-[56%] lg:w-[38%]">
          {audiences.map((a, i) => (
            <article
              key={a.name}
              className="flex h-full flex-col rounded-base border border-system-line bg-system-raised p-6 lg:p-8"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-on-system-muted">
                  0{i + 1} / 0{audiences.length}
                </p>
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signal" />
              </div>
              <h3 className="display mt-10 text-[28px] text-on-system lg:text-[34px]">{a.name}</h3>
              <p className="mt-2 text-[15px] text-on-system-muted">{a.examples}</p>

              <dl className="mt-8 space-y-5 text-[15px]">
                <div>
                  <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-on-system-muted">The problem</dt>
                  <dd className="mt-1.5 text-on-system">{a.problem}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-on-system-muted">What we build first</dt>
                  <dd className="mt-1.5 text-on-system">{a.build}</dd>
                </div>
              </dl>

              <a
                href={a.href}
                className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-8 text-[15px] text-on-system underline decoration-system-line underline-offset-4 hover:decoration-on-system"
              >
                {a.linkLabel} <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </Carousel>
      </Reveal>
    </Section>
  );
}
