"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/icons";

type NavItem = { label: string; href: string };

/** `nav` is passed from the server layout so links to hidden sections are already filtered out. */
export function Navbar({ nav }: { nav: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Section links are "#id"; off the homepage they must point back to "/#id".
  const toHref = (href: string) => (pathname !== "/" && href.startsWith("#") ? `/${href}` : href);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline-soft bg-canvas/95 backdrop-blur supports-[backdrop-filter]:bg-canvas/90">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href={pathname === "/" ? "#top" : "/"}
          className="rounded-md"
          aria-label={`${site.name} — home`}
          onClick={() => setOpen(false)}
        >
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.label}
              href={toHref(item.href)}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button href={toHref(site.cta.primary.href)} className="hidden sm:inline-flex">
            {site.cta.primary.label}
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-soft lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        className={cn(
          "absolute inset-x-0 top-full overflow-hidden border-b border-hairline-soft bg-canvas transition-[max-height,opacity] duration-200 lg:hidden",
          open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <Container className="flex flex-col gap-1 py-4">
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.map((item) => (
              <a
                key={item.label}
                href={toHref(item.href)}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-[16px] font-medium text-ink transition-colors hover:bg-surface-soft"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-2 border-t border-hairline-soft pt-4">
            <Button href={toHref(site.cta.primary.href)} className="w-full" onClick={() => setOpen(false)}>
              {site.cta.primary.label}
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}