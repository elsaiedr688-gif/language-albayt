import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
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