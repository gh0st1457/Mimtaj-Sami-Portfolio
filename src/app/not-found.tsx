import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "This page does not exist on Mimtaj Hossain Sami's portfolio.",
  // Next injects its own `noindex` on the not-found route; declaring it here
  // as well would emit a second, redundant robots meta tag.
};

/**
 * Rendered to `out/404.html` by the static export. Cloudflare Pages serves that
 * file automatically for any path with no matching asset, so this page is the
 * real 404 experience in production — not a Next.js dev-only fallback.
 */
export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-24 sm:py-32"
    >
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#2563EB]">
        404 — Not Found
      </p>

      <h1 className="mt-5 max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight text-[#111111] sm:text-5xl">
        This page isn&rsquo;t here.
      </h1>

      <p className="mt-5 max-w-xl text-base leading-relaxed text-[#666666]">
        The link may be outdated, or the address was typed incorrectly. The
        portfolio itself is still one click away.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm bg-[#111111] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2563EB]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to homepage</span>
        </Link>

        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-sm border border-[#E5E5E5] bg-white px-6 py-3 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
        >
          <span>View projects</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-14 border-t border-[#E5E5E5] pt-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
          {SITE_CONFIG.name} — {SITE_CONFIG.headline}
        </p>
      </div>
    </main>
  );
}
