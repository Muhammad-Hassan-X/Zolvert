import Link from "next/link";
import { site, footer, social } from "@/lib/site";
import type { IconName } from "@/components/ui/icons";
import { Icon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { FooterCta } from "@/components/sections/FooterCta";
import { linksToHiddenSection } from "@/content/proof";

export function Footer() {
  return (
    <>
      <FooterCta />
      <footer className="system-band on-system pb-10 pt-16 text-on-system-muted lg:pt-20">
        <Container>
          <div className="grid grid-cols-12 gap-x-6 gap-y-12">
            <div className="col-span-12 lg:col-span-5">
              <Link href="/" className="inline-flex min-h-11 items-center rounded-base" aria-label={`${site.name} — home`}>
                <Logo tone="light" animated={false} />
              </Link>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed">
                Lead generation, AI qualification and CRM automation for B2B companies, built as
                one system you own.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-4 inline-flex min-h-11 items-center text-[15px] text-on-system underline-offset-4 hover:underline"
              >
                {site.email}
              </a>
            </div>

            {footer.columns.map((column) => (
              <nav key={column.title} aria-label={column.title} className="col-span-6 sm:col-span-4 lg:col-span-2">
                <h2 className="font-mono text-[12px] uppercase tracking-[0.08em] text-on-system">{column.title}</h2>
                <ul className="mt-4 flex flex-col">
                  {column.links
                    .filter((link) => !linksToHiddenSection(link.href))
                    .map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="inline-flex min-h-11 min-w-11 items-center text-[15px] transition-colors duration-150 hover:text-on-system">
                          {link.label}
                        </a>
                      </li>
                    ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-system-line pt-6 sm:flex-row sm:items-center">
            <p className="text-[14px]">
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <ul className="-ml-3 flex flex-wrap items-center sm:ml-0">
              {social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.label} (opens in a new tab)`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-base transition-colors duration-150 hover:text-on-system"
                  >
                    <Icon name={item.icon as IconName} className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </footer>
    </>
  );
}
