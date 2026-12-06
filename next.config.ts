import type { NextConfig } from "next";

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Only restricts framing / mixed content, so it cannot break scripts, styles,
  // maps or the Sanity studio.
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; upgrade-insecure-requests",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Always put <title>, description, canonical and OG tags in <head> (never stream
  // them into <body>), so every crawler, not only Google's, reads them.
  htmlLimitedBots: /.*/,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // No 2048/3840 variants: no image on the site is shown that large.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/من-نحن",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/عن-الشركة",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/فروعنا",
        destination: "/branches",
        permanent: true,
      },
      {
        source: "/فروعنا/شركه-عوازل-بجازان",
        destination: "/branches/شركه-عوازل-بجازان",
        permanent: true,
      },
      {
        source: "/فروعنا/شركه-تسليك-بجازان",
        destination: "/branches/شركه-تسليك-بجازان",
        permanent: true,
      },
      {
        source: "/فروعنا/:slug",
        destination: "/branches/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;