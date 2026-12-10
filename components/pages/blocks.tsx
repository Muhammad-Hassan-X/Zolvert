import type { ReactNode } from "react";
import { services } from "@/lib/services";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/Section";
import { Icon } from "@/components/ui/icons";
import type { Crumb } from "@/lib/seo";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";

/**
 * Top of an inner page: breadcrumbs, label, the page's single H1, intro copy and an
 * optional aside. `breadcrumbs` is the trail after Home, ending with this page.
 */
export function PageHero({
  label,
  title,
  children,
  aside,
  breadcrumbs,
}: {
  label: string;
  title: string;
  children?: ReactNode;
  aside?: ReactNode;
  breadcrumbs?: readonly Crumb[];
}) {
  return (
    <section className="bg-canvas">
      <Container className="grid grid-cols-12 gap-x-6 gap-y-12 pb-[72px] pt-12 lg:pb-28 lg:pt-20">
        {breadcrumbs ? <Breadcrumbs trail={breadcrumbs} className="col-span-12 -mb-8 -mt-4 lg:-mt-10" /> : null}
        <div className="col-span-12 lg:col-span-7">
          <SectionLabel number="00">{label}</SectionLabel>
          <h1 className="display mt-5 text-balance text-[clamp(2.5rem,5.5vw,5rem)] text-ink">{title}</h1>
          {children}
        </div>
        {aside ? (
          <div className="col-span-12 sm:col-span-8 lg:col-span-4 lg:col-start-9 lg:self-center">{aside}</div>
        ) : null}
      </Container>
    </section>
  );
}

/** Numbered steps on a ruled grid ("How it works"). */
export function StepList({ steps }: { steps: readonly { title: string; body: string }[] }) {
  return (
    <ol className="mt-12 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="border-b border-hairline py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
        >
          <p className="font-mono text-[13px] text-muted">0{i + 1}</p>
          <h3 className="display mt-3 text-[22px] text-ink">{step.title}</h3>
          <p className="mt-3 text-[15px] text-muted">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** Accessible accordion on <details>/<summary>, matching the homepage FAQ. */
export function FaqList({ faqs }: { faqs: readonly { q: string; a: string }[] }) {
  return (
    <div className="border-t border-ink">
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
  );
}

/** Links to the service pages, optionally leaving out the current one. */
export function ServiceLinks({ exclude }: { exclude?: string }) {
  return (
    <ul className="mt-12 border-t border-ink">
      {services
        .filter((s) => s.slug !== exclude)
        .map((s) => (
          <li key={s.slug} className="border-b border-hairline">
            <a href={`/services/${s.slug}`} className="group grid grid-cols-12 items-baseline gap-x-6 gap-y-1 py-6">
              <span className="display col-span-12 text-[24px] text-ink group-hover:underline sm:col-span-5">{s.label}</span>
              <span className="col-span-12 text-muted sm:col-span-6">{s.outcome}</span>
              <Icon name="arrow-right" className="col-span-1 hidden h-4 w-4 justify-self-end text-ink sm:block" />
            </a>
          </li>
        ))}
    </ul>
  );
}

/** Clearly marked spot for information the owner still has to supply. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-base border border-dashed border-hairline-strong bg-surface p-6 font-mono text-[14px] text-ink">
      {children}
    </p>
  );
}
