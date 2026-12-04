"use client";

import { usePathname } from "next/navigation";
import { deliveryPromise, site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

/** Final CTA band above the footer. Hidden on the homepage, which ends in the booking section. */
export function FooterCta() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <section aria-labelledby="footer-cta-title" className="border-t border-hairline bg-canvas">
      <Container className="flex flex-col items-center py-[72px] text-center lg:py-28">
        <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-muted">{deliveryPromise}</p>
        <h2 id="footer-cta-title" className="display mt-5 max-w-3xl text-balance text-[2.5rem] text-ink sm:text-6xl">
          Ready for more booked calls?
        </h2>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/#book-a-call" size="lg">
            {site.cta.primary.label}
          </Button>
          <Button href={`mailto:${site.email}`} variant="secondary" size="lg">
            Email us
          </Button>
        </div>
      </Container>
    </section>
  );
}
