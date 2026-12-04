import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Sources the site actually needs:
// - Cal.com: embed.js from app.cal.com, and the booking iframe from app.cal.com / cal.com.
// - Vercel: the preview-deployment toolbar (vercel.live, which uses Pusher for comments).
const CAL = "https://app.cal.com https://cal.com";
const VERCEL_LIVE = "https://vercel.live";

const csp = [
  "default-src 'self'",
  // 'unsafe-inline' is needed for Next's inline bootstrap and JSON-LD scripts on a
  // statically rendered site (nonces would force dynamic rendering).
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://app.cal.com ${VERCEL_LIVE}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data: ${CAL} ${VERCEL_LIVE} https://vercel.com`,
  "font-src 'self' https://vercel.live https://assets.vercel.com",
  `connect-src 'self' ${CAL} ${VERCEL_LIVE} wss://ws-us3.pusher.com`,
  `frame-src ${CAL} ${VERCEL_LIVE}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  // Not in dev: it would upgrade http://localhost requests and break the dev server.
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  devIndicators: false,

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  async redirects() {
    // Canonical host is www. If the apex domain is also served by this app, send it to www.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "zolvert.com" }],
        destination: "https://www.zolvert.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
