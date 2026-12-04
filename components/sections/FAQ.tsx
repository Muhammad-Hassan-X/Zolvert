import { faqs } from "@/lib/site";
import { Section, SectionLabel } from "@/components/ui/Section";
import { Reveal, Words } from "@/components/ui/Reveal";

/** Accessible accordion built on <details>/<summary>. FAQPage JSON-LD uses the same data. */
export function FAQ() {
  return (
    <Section id="faq" tone="paper">
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel number="07">FAQ</SectionLabel>
            <Reveal mode="words" as="h2" className="display mt-5 text-balance text-[2.25rem] text-ink sm:text-5xl">
              <Words text="Questions before you book." />
            </Reveal>
            <p className="mt-6 max-w-sm text-muted">Anything not covered here, bring it to the call.</p>
          </div>
        </div>
        <div className="col-span-12 border-t border-ink lg:col-span-7 lg:col-start-6">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border-b border-hairline">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 text-[18px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span
                  aria-hidden="true"
                  className="relative h-3.5 w-3.5 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-px before:w-full before:bg-ink after:absolute after:left-1/2 after:top-0 after:h-full after:w-px after:bg-ink after:transition-transform after:duration-300 group-open:after:scale-y-0"
                />
              </summary>
              <p className="max-w-2xl pb-7 text-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
