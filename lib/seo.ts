import type { Metadata } from "next";
import { site, social } from "@/lib/site";

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Zolvert — B2B lead generation and AI automation",
};

/** Full www URL of the logo, for JSON-LD. */
export const LOGO_URL = `${site.url}/zolvert-mark.png`;

/** Social profiles, for the JSON-LD sameAs array. */
export const SAME_AS = social.map((s) => s.href);

/**
 * Metadata for one page: its own title, description and self-referencing canonical,
 * plus Open Graph and Twitter fields. Next.js merges metadata shallowly, so a page that
 * set only `openGraph.url` would lose the layout's share image; this sets every field.
 */
export function pageMetadata({
  path,
  title,
  description,
  absoluteTitle = false,
}: {
  /** Path starting with "/", e.g. "/services/cold-email-outreach". */
  path: string;
  title: string;
  description: string;
  /** Use the title as-is instead of appending " | Zolvert". */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const url = path === "/" ? `${site.url}/` : `${site.url}${path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** FAQPage JSON-LD from a list of questions and answers. */
export function faqJsonLd(faqs: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

/** Stable JSON-LD ids, so every page can point at the same organisation and website. */
export const ORG_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;
export const FOUNDER_ID = `${site.url}/about#founder`;

/** Reference to the organisation defined once in the root layout. */
export const ORG_REF = { "@id": ORG_ID } as const;

export type Crumb = { name: string; path: string };

/** BreadcrumbList JSON-LD. Pass the trail after "Home"; Home is added first. */
export function breadcrumbJsonLd(trail: readonly Crumb[]) {
  const all = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.path === "/" ? `${site.url}/` : `${site.url}${c.path}`,
    })),
  };
}
