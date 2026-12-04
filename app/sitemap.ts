import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { verified } from "@/content/proof";

type Entry = MetadataRoute.Sitemap[number];

/** Indexable pages that are not generated from data. Never add redirects, 404s or #section links. */
const STATIC_PAGES: { path: string; priority: number; changeFrequency: Entry["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/case-studies", priority: 0.6, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

/**
 * www URLs only. The sitemap is generated at build time, so lastModified is the build date.
 * Service and case-study pages come from their data files, so new ones are added automatically.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const url = (path: string) => (path === "/" ? `${site.url}/` : `${site.url}${path}`);

  return [
    ...STATIC_PAGES.map((p) => ({ url: url(p.path), lastModified, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...services.map((s) => ({
      url: url(`/services/${s.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...verified.caseStudies.map((c) => ({
      url: url(`/case-studies/${c.slug}`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
