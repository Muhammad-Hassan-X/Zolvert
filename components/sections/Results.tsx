import { verified } from "@/content/proof";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { CaseStudyDrawer } from "@/components/results/CaseStudyDrawer";

/** Results, case studies and testimonials in one section. Only verified proof renders. */
export function Results() {
  const { resultStats: stats, caseStudies, testimonials } = verified;
  if (stats.length === 0 && caseStudies.length === 0 && testimonials.length === 0) return null;

  return (
    <Section id="results" tone="paper">
      <SectionHeader
        number="05"
        label="Results"
        title="What changes when the system is running."
        intro={<p>Averages across active client accounts, followed by two of the systems behind them.</p>}
      />

      {stats.length > 0 ? (
        <dl className="mt-16 grid grid-cols-2 gap-x-6 border-t border-ink lg:mt-20 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} index={i} className="border-b border-hairline py-7">
              <dt className="text-[15px] font-medium text-ink">{stat.label}</dt>
              <dd className="mt-3">
                <CountUp value={stat.value} className="display block text-[clamp(2.5rem,5vw,4rem)] leading-none text-ink" />
                <span className="mt-3 block text-[14px] leading-snug text-muted">{stat.note}</span>
                {stat.source ? (
                  <span className="mt-2 block font-mono text-[11px] text-muted">Source: {stat.source}</span>
                ) : null}
              </dd>
            </Reveal>
          ))}
        </dl>
      ) : null}

      {caseStudies.length > 0 ? (
        <div className="mt-20 lg:mt-28">
          <h3 className="font-mono text-[13px] uppercase tracking-[0.08em] text-muted">Case studies</h3>
          <div className="mt-4 border-t border-ink">
            {caseStudies.map((study, i) => (
              <CaseStudyDrawer key={study.slug} study={study} index={i} />
            ))}
          </div>
        </div>
      ) : null}

      {testimonials.length > 0 ? (
        <div className="mt-20 lg:mt-28">
          <h3 className="font-mono text-[13px] uppercase tracking-[0.08em] text-muted">In their words</h3>
          <ul className="mt-8 grid gap-12 lg:grid-cols-3 lg:gap-10">
            {testimonials.map((t, i) => (
              <Reveal as="li" key={t.name} index={i}>
                <figure className="flex h-full flex-col border-l border-ink pl-6">
                  <blockquote className="flex-1 text-[18px] leading-[1.55] text-ink">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-base bg-hairline font-mono text-[12px] text-ink"
                    >
                      {t.initials}
                    </span>
                    <span>
                      <span className="block text-[15px] font-medium text-ink">{t.name}</span>
                      <span className="block text-[14px] text-muted">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
