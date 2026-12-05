import type { NextConfig } from "next";

/**
 * The canonical URL is baked into canonical tags, sitemap.xml, robots.txt and
 * the Open Graph metadata at build time. If it is left at the example default,
 * search engines get told the site lives at a domain that does not exist — a
 * silent SEO failure, so warn loudly instead.
 */
if (!process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    "\n[next.config] NEXT_PUBLIC_SITE_URL is not set.\n" +
      "  Canonical URLs, sitemap.xml and robots.txt will point at the example\n" +
      "  domain mimtajhossainsami.example.com.\n" +
      "  Set it before deploying, e.g. NEXT_PUBLIC_SITE_URL=https://<project>.pages.dev\n"
  );
}

const nextConfig: NextConfig = {
  /**
   * Emit a fully static site into `out/` for Cloudflare Pages.
   * This disables every server runtime feature: route handlers, server
   * actions, ISR, middleware, and dynamic params without generateStaticParams.
   */
  output: "export",

  /**
   * `cacheComponents` (and `partialPrefetching`) were removed deliberately.
   * They are hard-incompatible with static export: `output: "export"` requires
   * the metadata routes (icon, opengraph-image, robots, sitemap) to declare
   * `dynamic = "force-static"`, while `cacheComponents` rejects that config
   * with "Route segment config dynamic is not compatible with
   * nextConfig.cacheComponents". Verified by building both ways.
   */

  /**
   * Cloudflare Pages serves `/about/index.html` for `/about/`. Trailing slashes
   * make the exported file layout match what the CDN expects, so no redirect
   * rules are needed to resolve extensionless URLs.
   */
  trailingSlash: true,

  images: {
    /**
     * The default next/image loader calls a Node server to resize on demand,
     * which does not exist on a static host. `unoptimized` emits plain <img>
     * with the original asset instead of a /_next/image URL that would 404.
     */
    unoptimized: true,
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
