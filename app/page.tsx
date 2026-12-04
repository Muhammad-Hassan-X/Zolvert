import type { Metadata } from "next";
import { faqs, founder, HOME_TITLE, site } from "@/lib/site";
import { services } from "@/lib/services";
import { faqJsonLd, LOGO_URL, pageMetadata, SAME_AS } from "@/lib/seo";
import { jsonLdScript } from "@/lib/jsonld";
import { Hero } from "@/components/sections/Hero";
import { CredibilityStrip } from "@/components/sections/CredibilityStrip";
import { Founder } from "@/components/sections/Founder";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Capabilities } from "@/components/sections/Capabilities";
import { Results } from "@/components/sections/Results";
import { Packages } from "@/components/sections/Packages";
import { FAQ } from "@/components/sections/FAQ";
import { BookCall } from "@/components/sections/BookCall";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: HOME_TITLE,
  absoluteTitle: true,
  description: site.description,
});

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  logo: LOGO_URL,
  image: `${site.url}/og.png`,
  email: site.email,
  sameAs: SAME_AS,
  description: site.description,
  areaServed: "Worldwide",
  founder: {
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.role,
    ...(founder.photo ? { image: `${site.url}${founder.photo}` } : {}),
    sameAs: [founder.linkedin],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.label, description: s.description, url: `${site.url}/services/${s.slug}` },
    })),
  },
};

// Generated from the same data as the FAQ section, so the two never drift.
const faqSchema = faqJsonLd(faqs);

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(orgJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqSchema) }} />
      <Hero />
      <CredibilityStrip />
      <Founder />
      <Services />
      <HowItWorks />
      <Capabilities />
      <Results />
      <Packages />
      <FAQ />
      <BookCall />
    </>
  );
}
