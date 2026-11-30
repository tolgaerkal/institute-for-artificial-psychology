import type { NextConfig } from "next";

// STATIC_EXPORT=1 produces a fully static copy in ./out (used for standalone previews).
// Redirects and headers are server features, so they are omitted in that mode.
const isExport = process.env.STATIC_EXPORT === "1";

async function redirects() {
  return [
    // Friendly aliases. Add legacy routes here if an earlier site existed.
    { source: "/framework", destination: "/research-framework", permanent: true },
    { source: "/research/experiment-001", destination: "/research/experiments/001", permanent: true },
    { source: "/thesis", destination: "/founding-thesis", permanent: true },
    { source: "/foundations", destination: "/scientific-foundations", permanent: true },
    { source: "/safety", destination: "/ai-safety", permanent: true },
    // Browsers request /favicon.ico by default; serve the neutral icon instead of a 404.
    { source: "/favicon.ico", destination: "/icon.svg", permanent: true },
  ];
}

async function headers() {
  return [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ],
    },
  ];
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isExport ? { output: "export" as const, trailingSlash: true } : { redirects, headers }),
};

export default nextConfig;
