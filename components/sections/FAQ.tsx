import { faqs } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { BadgePill } from "@/components/ui/BadgePill";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/icons";

export function FAQ() {
  return (
    <section id="faq" className="border-t border-hairline-soft bg-canvas py-16 sm:py-24">
      <Container className="max-w-3xl">
        <SectionHead
          eyebrow={<BadgePill>FAQ</BadgePill>}
          title={
            <span className="text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-[40px]">
              Before you book, the things clients ask
            </span>
          }
          description="Straight answers, no sales theatre. Anything else, bring it to the call."
        />
        <div className="mt-12 flex flex-col gap-3">
          {faqs.map((faq, index) => (
            <Reveal key={faq.q} delay={index * 60}>
              <details className="group rounded-md border border-hairline bg-surface-card">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-[16px] font-medium text-ink select-none [&::-webkit-details-marker]:hidden sm:px-6">
                  {faq.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-hairline bg-canvas transition-transform duration-300 group-open:rotate-180">
                    <Icon name="chevron-down" className="h-4 w-4 text-ink" />
                  </span>
                </summary>
                <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted sm:px-6">{faq.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}