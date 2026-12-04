import type { Metadata } from "next";
import { faqs, founder, pillars, site } from "@/lib/site";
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

export const metadata: Metadata = {
  title: { absolute: `Zolvert — ${site.tagline}` },
  description: site.description,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  areaServed: "Worldwide",
  founder: {
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.role,
    sameAs: [founder.linkedin],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: pillars.map((p) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: p.name, description: p.summary, url: `${site.url}/services/${p.slug}` },
    })),
  },
};

// Generated from the same data as the FAQ section, so the two never drift.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(orgJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd) }} />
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
