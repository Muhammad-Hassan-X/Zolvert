import Link from "next/link";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";
import { jsonLdScript } from "@/lib/jsonld";

/**
 * Visible breadcrumb trail plus its BreadcrumbList JSON-LD, built from one list so the two
 * always match. `trail` excludes Home; the last item is the current page.
 */
export function Breadcrumbs({ trail, className }: { trail: readonly Crumb[]; className?: string }) {
  const all = [{ name: "Home", path: "/" }, ...trail];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(trail)) }} />
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-x-2 font-mono text-[13px] uppercase tracking-[0.08em] text-muted">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-x-2">
                {last ? (
                  <span aria-current="page" className="text-ink">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.path} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">
                      {c.name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
