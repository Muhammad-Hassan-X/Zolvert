import { whyZolvert } from "@/lib/site";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/** Why Zolvert: four editorial rows, each drawing its rule as it reveals. */
export function WhyZolvert() {
  return (
    <Section id="why-zolvert" tone="white">
      <SectionHeader
        number="06"
        label="Why Zolvert"
        title="Built to keep working after we hand it over."
        intro={
          <p>
            Agencies usually sell one piece: the ads, the automation or the CRM. We build the whole
            path and set it up so it stays yours.
          </p>
        }
      />

      <ol className="mt-16 lg:mt-20">
        {whyZolvert.map((item, i) => (
          <Reveal as="li" key={item.title} index={i}>
            <span aria-hidden="true" className="draw-rule block h-px bg-ink" />
            <div className="grid grid-cols-12 gap-x-6 gap-y-3 py-8 lg:py-10">
              <p className="col-span-12 font-mono text-[13px] text-muted lg:col-span-1">0{i + 1}</p>
              <h3 className="display col-span-12 text-[24px] text-ink lg:col-span-4 lg:text-[28px]">
                {item.title}
              </h3>
              <p className="col-span-12 max-w-xl text-[16px] leading-relaxed text-body lg:col-span-6 lg:col-start-7">
                {item.body}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
