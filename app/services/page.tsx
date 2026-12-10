import type { Metadata } from "next";
import { deliveryPromise, site } from "@/lib/site";
import { services } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { jsonLdScript } from "@/lib/jsonld";
import { Section, SectionLabel } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { PageHero, ServiceLinks } from "@/components/pages/blocks";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "B2B Lead Generation & Sales Automation Services",
  description:
    "Zolvert's services: B2B lead generation, cold email outreach, Meta ads, AI automation with n8n, and CRM and GoHighLevel setup, built as one system.",
});

const listJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${site.name} services`,
  itemListElement: services.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.label,
    url: `${site.url}/services/${s.slug}`,
  })),
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(listJsonLd) }} />
      <PageHero
        label="Services"
        title="Lead generation and sales automation, built as one system."
        breadcrumbs={[{ name: "Services", path: "/services" }]}
      >
        <p className="mt-6 max-w-xl text-[18px] text-body">
          Each service works on its own, but the gains come from connecting them: the lead your
          campaigns capture is answered, qualified and booked without anyone copying it between
          tools. {deliveryPromise}.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/#book-a-call" size="lg">
            {site.cta.primary.label}
          </Button>
          <Button href="/#packages" variant="secondary" size="lg">
            See pricing
          </Button>
        </div>
      </PageHero>

      <Section tone="white" aria-labelledby="all-services-title">
        <SectionLabel number="01">All services</SectionLabel>
        <h2 id="all-services-title" className="display mt-5 max-w-3xl text-balance text-[2.25rem] text-ink sm:text-5xl">
          Pick a starting point.
        </h2>
        <ServiceLinks />
      </Section>
    </>
  );
}
