import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { founder, HOME_TITLE, site } from "@/lib/site";
import { FOUNDER_ID, LOGO_URL, OG_IMAGE, ORG_ID, SAME_AS, WEBSITE_ID } from "@/lib/seo";
import { jsonLdScript } from "@/lib/jsonld";
import { services } from "@/lib/services";
import { MOTION_BOOT_SCRIPT } from "@/lib/motion";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { MotionEffects } from "@/components/providers/MotionEffects";
import { linksToHiddenSection } from "@/content/proof";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Display face: only weight 600 is used.
const geist = Geist({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-geist",
  display: "swap",
});

// Mono for labels, metrics and logs; not needed for first paint.
const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

const visibleNav = site.nav.filter((item) => !linksToHiddenSection(item.href));
// Only labels and links go to the client, not the page copy.
const serviceNav = services.map((s) => ({ label: s.label, href: `/services/${s.slug}` }));

/**
 * The organisation, its founder and the website, defined once for the whole site.
 * Pages point at them by @id (ORG_REF in lib/seo.ts) instead of repeating the details.
 */
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG_ID,
      name: site.name,
      url: `${site.url}/`,
      logo: { "@type": "ImageObject", url: LOGO_URL },
      image: `${site.url}/og.png`,
      email: site.email,
      description: site.description,
      sameAs: SAME_AS,
      areaServed: "Worldwide",
      founder: { "@id": FOUNDER_ID },
      contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, url: site.bookingUrl },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.label, description: s.description, url: `${site.url}/services/${s.slug}` },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: founder.name,
      jobTitle: founder.role,
      ...(founder.photo ? { image: `${site.url}${founder.photo}` } : {}),
      url: `${site.url}/about`,
      worksFor: { "@id": ORG_ID },
      sameAs: [founder.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: site.name,
      url: `${site.url}/`,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
  ],
};

/**
 * Defaults only. No canonical or og:url here: a layout's canonical is inherited by every
 * page that doesn't set its own, which pointed /privacy and /terms at the homepage.
 * Each page sets its own through pageMetadata() in lib/seo.ts.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url), // https://www.zolvert.com
  title: {
    default: HOME_TITLE,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: HOME_TITLE,
    description: site.description,
    images: [OG_IMAGE],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: site.description,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  // Search Console and Bing Webmaster ownership tags. Set the codes as Vercel env vars;
  // nothing is output until they exist.
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geist.variable} ${geistMono.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        {/* Sets html[data-motion="on"] before first paint unless reduced motion is preferred. */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(siteJsonLd) }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          data-no-smooth
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-base focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-canvas"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <MotionEffects />
        <Navbar nav={visibleNav} services={serviceNav} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
