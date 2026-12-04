import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  // Absolute so it doesn't inherit the homepage default; reads "Page not found — Zolvert".
  title: { absolute: `Page not found — ${site.name}` },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-canvas">
      <Container className="flex min-h-[60svh] flex-col items-start justify-center gap-6 py-24">
        <p className="text-sm font-medium text-muted">404</p>
        <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-5xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="max-w-lg text-[17px] leading-relaxed text-muted">
          The link may be old or mistyped. You can head back to the homepage, or book a call and
          we&apos;ll take it from there.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href={`/${site.cta.primary.href}`} variant="secondary">
            {site.cta.primary.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
