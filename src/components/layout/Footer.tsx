import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#E5E5E5] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-[#111111]">
              {SITE_CONFIG.shortBrand}
            </p>
            <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#2563EB]">
              AI | SEO | MARKETING SYSTEMS
            </p>
            <p className="mt-3 font-serif text-base italic text-[#666666]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#666666]">
            {SITE_CONFIG.links.linkedin && (
              <a
                href={SITE_CONFIG.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#111111]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            )}

            {SITE_CONFIG.links.github && (
              <a
                href={SITE_CONFIG.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#111111]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            )}

            <a
              href={`mailto:${SITE_CONFIG.links.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#111111]"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[#666666] sm:flex-row sm:items-center">
          <p>&copy; 2026 {SITE_CONFIG.name}.</p>
          <p className="font-mono uppercase tracking-[0.12em]">
            {SITE_CONFIG.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
