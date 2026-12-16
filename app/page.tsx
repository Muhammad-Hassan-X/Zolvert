import type { Metadata } from "next";
import { faqs, HOME_TITLE, site } from "@/lib/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { jsonLdScript } from "@/lib/jsonld";
import { Hero } from "@/components/sections/Hero";
import { CredibilityStrip } from "@/components/sections/CredibilityStrip";
import { Founder } from "@/components/sections/Founder";
import { Services } from "@/components/sections/Services";
import { WhoWeWorkWith } from "@/components/sections/WhoWeWorkWith";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Capabilities } from "@/components/sections/Capabilities";
import { Results } from "@/components/sections/Results";
import { WhyZolvert } from "@/components/sections/WhyZolvert";
import { Packages } from "@/components/sections/Packages";
import { FAQ } from "@/components/sections/FAQ";
import { BookCall } from "@/components/sections/BookCall";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: HOME_TITLE,
  absoluteTitle: true,
  description: site.description,
});

// Generated from the same data as the FAQ section, so the two never drift.
const faqSchema = faqJsonLd(faqs);

export default function HomePage() {
  return (
    <>
      {/* Organization, founder and WebSite JSON-LD come from the root layout. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqSchema) }} />
      <Hero />
      <CredibilityStrip />
      <Founder />
      <Services />
      <WhoWeWorkWith />
      <HowItWorks />
      <Capabilities />
      <Results />
      <WhyZolvert />
      <Packages />
      <FAQ />
      <BookCall />
    </>
  );
}
