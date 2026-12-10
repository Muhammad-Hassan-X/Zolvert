import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";

export function LegalShell({
  title,
  path,
  updated,
  children,
}: {
  title: string;
  /** This page's path, for the breadcrumb trail. */
  path: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-hairline bg-canvas">
      <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Breadcrumbs trail={[{ name: title, path }]} className="-mt-8 mb-6" />
        <p className="text-[13px] font-medium text-muted">Last updated: {updated}</p>
        <h1 className="mt-2 display text-[2.5rem] text-ink sm:text-5xl">
          {title}
        </h1>
        <div className="prose-zolvert mt-10 space-y-8">{children}</div>
      </div>
    </div>
  );
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-[20px] font-semibold text-ink">{heading}</h2>
      <div className="mt-3 space-y-3 text-[16px] leading-relaxed text-body">{children}</div>
    </section>
  );
}

export function LegalParagraph({ children }: { children: ReactNode }) {
  return <p>{children}</p>;
}

export function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}