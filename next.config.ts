import type { NextConfig } from "next";

// Our CRM Supabase project only: a wildcard would let any project's bucket use the image optimizer.
const SUPABASE_HOST = (() => {
  try {
    return new URL(process.env.SUPABASE_URL ?? "").hostname;
  } catch {
    return "*.supabase.co";
  }
})();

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
        hostname: SUPABASE_HOST,
        pathname: "/storage/v1/object/public/site-articles/**",
      },
      {
        protocol: "https",
        hostname: SUPABASE_HOST,
        pathname: "/storage/v1/object/public/site-images/**",
      },
    ],
  },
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
  // sitemap files at the root (lib/sitemap.ts); a folder name cannot be half dynamic in the App Router
  async rewrites() {
    return [{ source: "/sitemap-:group([a-z]+).xml", destination: "/sitemaps/:group.xml" }];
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
      // Old-URL and careers redirects are editable now: site_content 'redirects', applied in middleware.ts.
      // /fa (Farsi was retired) folds into English; a /fa/<old url> then takes the editable redirect too.
      { source: "/fa", destination: "/", statusCode: 301 as const },
      { source: "/fa/:path*", destination: "/:path*", statusCode: 301 as const },
    ];
  },
};

export default nextConfig;
