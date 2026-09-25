import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Outcomes } from "@/components/sections/Outcomes";
import { Testimonials } from "@/components/sections/Testimonials";
import { Capabilities } from "@/components/sections/Capabilities";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: `Zolvert — ${site.tagline}`,
  description: site.description,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  areaServed: "Worldwide",
  knowsAbout: [
    "B2B lead generation",
    "Client acquisition",
    "AI automation",
    "Sales operations",
    "CRM management",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Services />
      <HowItWorks />
      <Outcomes />
      <Testimonials />
      <Capabilities />
      <CTABand />
    </>
  );
}