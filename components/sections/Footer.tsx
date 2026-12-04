import Link from "next/link";
import { site, footer, social } from "@/lib/site";
import type { IconName } from "@/components/ui/icons";
import { Icon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { linksToHiddenSection } from "@/content/proof";

export function Footer() {
  return (
    <footer className="bg-surface-dark pt-14 pb-8 text-on-dark-soft">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="flex flex-col items-start gap-4">
            <Link
              href="/"
              className="rounded-md"
              aria-label={`${site.name} — home`}
            >
              <Logo tone="light" animated={false} />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed">
              {site.tagline}. Built to fill pipelines with qualified conversations — not metrics
              that just look good in a deck.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="text-sm font-medium text-on-dark underline-offset-4 hover:text-on-dark hover:underline"
            >
              {site.email}
            </a>
          </div>

          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-sm font-semibold text-on-dark">{column.title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.filter((link) => !linksToHiddenSection(link.href)).map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors hover:text-on-dark"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-surface-dark-elevated pt-6 sm:flex-row">
          <p className="text-sm">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-2 sm:justify-end sm:gap-3">
            {social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  style={{ color: item.color }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-[filter,background-color] hover:bg-surface-dark-elevated hover:brightness-125"
                >
                  <Icon name={item.icon as IconName} className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}