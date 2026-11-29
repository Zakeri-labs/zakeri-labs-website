import { readFileSync } from "node:fs";

import type { NextConfig } from "next";

// Redirects added in the Keystatic panel (content/redirects.json); applied on the next deploy.
const panelRedirects = (
  JSON.parse(readFileSync("content/redirects.json", "utf8")) as {
    items: { from: string; to: string; permanent: boolean }[];
  }
).items.filter((r) => /^\/[\w\-/.]*$/.test(r.from) && /^(\/|https?:\/\/)\S*$/.test(r.to));

// 301s for the old URLs. Farsi was retired; its pages fold into English.
const moved: [string, string][] = [
  ["/pricing", "/how-we-work"],
  ["/case-study", "/work"],
  ["/insights", "/articles"],
  // Sajjad's architecture (Nov 2026): Selected Work became Work.
  ["/selected-work", "/work"],
  ["/policy", "/privacy"],
  // The videos page became the video portfolio (Zakeri, 16 Nov 2026).
  ["/videos", "/portfolio"],
  ["/privacy-policy", "/privacy"],
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Two root layouts (English and /ar) keep every page static; unmatched URLs use app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  outputFileTracingRoot: import.meta.dirname,
  // Video covers: Cloudflare R2 (media.zakeri.dev), YouTube thumbnails, and covers still in the old Supabase bucket.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "media.zakeri.dev" },
      { protocol: "https", hostname: "i.ytimg.com" },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/site-videos/**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/site-articles/**",
      },
    ],
  },
  // The content panel's JSON is read at request time.
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },
  // Sajjad (SEO): keep zakeri.dev out of the index. robots.txt stays open so Google can see this header.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "(.*\\.)?zakeri\\.dev" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      // client logos: unhashed names, so a day of browser cache, not immutable
      {
        source: "/clients/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // omanai.tech is the SEO host. zakeri.dev keeps serving the site (Zakeri's call), but every
      // page's canonical points at omanai.tech so Google indexes only that domain.
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "www.omanai.tech" }],
        destination: "https://omanai.tech/:path*",
        permanent: true,
      },
      ...panelRedirects.map((r) => ({ source: r.from, destination: r.to, permanent: r.permanent })),
      ...moved.flatMap(([from, to]) => [
        { source: from, destination: to, statusCode: 301 as const },
        { source: `/ar${from}`, destination: `/ar${to}`, statusCode: 301 as const },
        { source: `/fa${from}`, destination: to, statusCode: 301 as const },
      ]),
      // Careers live on the hiring site.
      {
        source: "/:p(careers|jobs)",
        destination: "https://job.omanai.tech",
        statusCode: 301 as const,
      },
      {
        source: "/ar/:p(careers|jobs)",
        destination: "https://job.omanai.tech",
        statusCode: 301 as const,
      },
      { source: "/fa", destination: "/", statusCode: 301 as const },
      { source: "/fa/:path*", destination: "/:path*", statusCode: 301 as const },
    ];
  },
};

export default nextConfig;
