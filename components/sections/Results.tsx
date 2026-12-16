import { verified } from "@/content/proof";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Odometer } from "@/components/ui/Odometer";
import { TestimonialSlider } from "@/components/results/TestimonialSlider";
import { CaseStudyDrawer } from "@/components/results/CaseStudyDrawer";
import { Carousel } from "@/components/ui/Carousel";

/** Results, case studies and testimonials in one section. Only verified proof renders. */
export function Results() {
  const { resultStats: stats, caseStudies, testimonials } = verified;
  if (stats.length === 0 && caseStudies.length === 0 && testimonials.length === 0) return null;

  return (
    <Section id="results" tone="paper">
      <SectionHeader
        number="06"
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
                <Odometer value={stat.value} className="display block text-[clamp(2.5rem,5vw,4rem)] leading-none text-ink" />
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
          <Reveal>
            <Carousel label="Case studies" className="mt-6" itemClassName="w-[88%] sm:w-[70%] lg:w-[58%]">
              {caseStudies.map((study, i) => (
                <CaseStudyDrawer key={study.slug} study={study} index={i} total={caseStudies.length} variant="card" />
              ))}
            </Carousel>
          </Reveal>
        </div>
      ) : null}

      {testimonials.length > 0 ? (
        <div className="mt-20 lg:mt-28">
          <h3 className="font-mono text-[13px] uppercase tracking-[0.08em] text-muted">In their words</h3>
          <Reveal>
            <TestimonialSlider testimonials={testimonials} />
          </Reveal>
        </div>
      ) : null}
    </Section>
  );
}
