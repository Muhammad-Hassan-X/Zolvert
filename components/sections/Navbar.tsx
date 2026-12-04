"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/icons";

type NavItem = { label: string; href: string };

const COMPACT_AFTER_PX = 80;

/** `nav` comes from the server layout so links to hidden sections are already filtered out. */
export function Navbar({ nav, services }: { nav: readonly NavItem[]; services: readonly NavItem[] }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Section links are "#id"; off the homepage they must point back to "/#id".
  const toHref = (href: string) => (!isHome && href.startsWith("#") ? `/${href}` : href);

  // Compact header after 80px of scroll.
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > COMPACT_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    if (!isHome) return;
    const ids = nav.map((item) => item.href.replace(/^\/?#/, ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        // The first section (in page order) that is in the middle band of the viewport.
        const current = ids.find((id) => visible.has(id)) ?? null;
        setActive(current);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome, nav]);

  // Services dropdown: closes on Esc (focus back to its button), outside click, or focus leaving it.
  useEffect(() => {
    if (!servicesOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setServicesOpen(false);
      servicesButtonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [servicesOpen]);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Mobile menu: lock scroll, Esc closes, focus is trapped inside the panel.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    // The toggle (now "Close menu") stays reachable inside the trap.
    const focusables = () => [
      ...(toggleRef.current ? [toggleRef.current] : []),
      ...Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []),
    ];
    focusables()[1]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ease-brand",
        compact || open
          ? "border-hairline bg-canvas/90 backdrop-blur supports-[backdrop-filter]:bg-canvas/80"
          : "border-transparent bg-canvas"
      )}
    >
      <Container
        className={cn(
          "flex items-center justify-between gap-4 transition-[height] duration-300 ease-brand",
          compact ? "h-14" : "h-[72px]"
        )}
      >
        <a
          href={isHome ? "#top" : "/"}
          className="flex min-h-11 items-center rounded-base"
          aria-label={`${site.name} — home`}
          onClick={() => setOpen(false)}
        >
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const id = item.href.replace(/^\/?#/, "");
            const isActive = isHome && active === id;
            if (item.label === "Services") {
              const onServicePage = pathname.startsWith("/services");
              return (
                <div
                  key={item.label}
                  ref={servicesRef}
                  className="relative"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setServicesOpen(false);
                  }}
                >
                  <button
                    ref={servicesButtonRef}
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    onClick={() => setServicesOpen((v) => !v)}
                    className={cn(
                      "relative flex h-11 items-center gap-1 px-3 text-[15px] transition-colors duration-150",
                      isActive || onServicePage || servicesOpen ? "text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    {item.label}
                    <Icon
                      name="chevron-down"
                      className={cn("h-3.5 w-3.5 transition-transform duration-200", servicesOpen && "rotate-180")}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 bottom-2 h-[2px] origin-left bg-signal transition-transform duration-300 ease-brand",
                        isActive || onServicePage ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                  </button>
                  <div
                    id="services-menu"
                    hidden={!servicesOpen}
                    className="absolute left-0 top-full mt-2 w-[300px] rounded-panel border border-hairline bg-surface p-2 shadow-[0_12px_32px_-12px_rgba(14,15,12,0.25)]"
                  >
                    <ul>
                      {services.map((service) => (
                        <li key={service.href}>
                          <a
                            href={service.href}
                            aria-current={pathname === service.href ? "page" : undefined}
                            onClick={() => setServicesOpen(false)}
                            className="flex min-h-11 items-center rounded-base px-3 text-[15px] text-ink hover:bg-canvas aria-[current=page]:bg-canvas"
                          >
                            {service.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="mt-1 flex min-h-11 items-center justify-between rounded-base border-t border-hairline px-3 text-[14px] text-muted hover:text-ink"
                    >
                      All services
                      <Icon name="arrow-right" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            }
            return (
              <a
                key={item.label}
                href={toHref(item.href)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative flex h-11 items-center px-3 text-[15px] transition-colors duration-150",
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 bottom-2 h-[2px] origin-left bg-signal transition-transform duration-300 ease-brand",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button href={toHref(site.cta.primary.href)}>
            {site.cta.primary.label}
          </Button>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => (open ? close() : setOpen(true))}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-base text-ink md:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </Container>
    </header>

      {/* Mobile: full-screen panel with backdrop. Rendered outside the header, whose
          backdrop-filter would otherwise become the containing block for this fixed panel. */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 top-[var(--header-h,56px)] z-40 md:hidden",
          open ? "visible" : "invisible"
        )}
        style={{ ["--header-h" as string]: compact ? "56px" : "72px" }}
      >
        <div
          aria-hidden="true"
          onClick={() => close(false)}
          className={cn(
            "absolute inset-0 bg-ink/40 transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={cn(
            "relative flex h-full flex-col overflow-y-auto overscroll-contain bg-canvas transition-transform duration-300 ease-brand",
            open ? "translate-y-0" : "-translate-y-4"
          )}
        >
          <Container className="flex flex-1 flex-col py-6">
            <nav aria-label="Mobile" className="flex flex-col">
              {nav.map((item) => (
                <a
                  key={item.label}
                  href={toHref(item.href)}
                  onClick={() => close(false)}
                  className="display flex min-h-14 items-center border-b border-hairline text-[28px] text-ink"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/about"
                onClick={() => close(false)}
                className="display flex min-h-14 items-center border-b border-hairline text-[28px] text-ink"
              >
                About
              </a>
              <a
                href="/contact"
                onClick={() => close(false)}
                className="display flex min-h-14 items-center border-b border-hairline text-[28px] text-ink"
              >
                Contact
              </a>
            </nav>
            <nav aria-label="Services" className="mt-8">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted">Services</p>
              <ul className="mt-2 grid grid-cols-1 min-[420px]:grid-cols-2 gap-x-4">
                {services.map((service) => (
                  <li key={service.href}>
                    <a
                      href={service.href}
                      onClick={() => close(false)}
                      className="flex min-h-11 items-center text-[16px] text-ink"
                    >
                      {service.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto pt-8">
              <Button
                href={toHref(site.cta.primary.href)}
                size="lg"
                className="w-full"
                onClick={() => close(false)}
              >
                {site.cta.primary.label}
              </Button>
              <a
                href={`mailto:${site.email}`}
                className="mt-4 flex min-h-11 items-center justify-center text-[15px] text-muted"
              >
                {site.email}
              </a>
            </div>
          </Container>
        </div>
      </div>
    </>
  );
}
