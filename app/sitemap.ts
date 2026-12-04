import type { MetadataRoute } from "next";
import { pillars, site } from "@/lib/site";
import { verified } from "@/content/proof";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    ...pillars.map((p) => ({
      url: `${site.url}/services/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/case-studies`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    ...verified.caseStudies.map((c) => ({
      url: `${site.url}/case-studies/${c.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: `${site.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
