import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { HOME_TITLE, site } from "@/lib/site";
import { OG_IMAGE } from "@/lib/seo";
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
