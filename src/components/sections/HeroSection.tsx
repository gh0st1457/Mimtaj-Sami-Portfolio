import Image from "next/image";
import { ArrowDownRight, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SITE_CONFIG } from "@/config/site";
import { HeroReveal } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[#E5E5E5] bg-white"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <HeroReveal delay={0}>
              <div className="inline-flex items-center gap-2.5 border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-1.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 bg-[#2563EB]"
                />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#666666]">
                  {SITE_CONFIG.roleLabel}
                </span>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.05}>
              <h1
                id="hero-heading"
                className="mt-6 text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]"
              >
                {SITE_CONFIG.shortBrand}
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.1}>
              <p className="mt-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#2563EB] sm:text-sm">
                AI, SEO &amp; MARKETING SYSTEMS
              </p>
            </HeroReveal>

            <HeroReveal delay={0.14}>
              <p className="mt-6 max-w-2xl font-serif text-xl leading-relaxed text-[#111111] sm:text-2xl">
                {SITE_CONFIG.supportingStatement}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.18}>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#666666]">
                {SITE_CONFIG.heroDescription}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.22}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-sm bg-[#111111] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB]"
                >
                  <span>View My Projects</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>

                <a
                  href={SITE_CONFIG.resumePath}
                  download={SITE_CONFIG.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#E5E5E5] bg-white px-6 py-3.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#F7F7F7]"
                >
                  <Download className="h-4 w-4 text-[#666666]" />
                  <span>Download Resume</span>
                </a>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.26}>
              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E5E5E5] pt-6 text-sm text-[#666666]">
                {SITE_CONFIG.links.linkedin && (
                  <a
                    href={SITE_CONFIG.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#2563EB]"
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
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#2563EB]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                )}

                <span className="hidden h-3 w-px bg-[#E5E5E5] sm:inline-block" />

                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#666666]">
                  Based in {SITE_CONFIG.location}
                </span>
              </div>
            </HeroReveal>
          </div>

          {/* Right editorial portrait column */}
          <div className="lg:col-span-5">
            <HeroReveal delay={0.12}>
              <div className="relative mx-auto max-w-sm lg:ml-auto lg:max-w-none">
                {/* Minimal geometric editorial offset border */}
                <div
                  aria-hidden="true"
                  className="absolute -right-3 -bottom-3 hidden h-full w-full border border-[#E5E5E5] bg-[#F7F7F7] sm:block"
                />
                <div
                  aria-hidden="true"
                  className="absolute -top-2.5 -left-2.5 h-5 w-5 border-t-2 border-l-2 border-[#2563EB]"
                />

                <figure className="relative border border-[#E5E5E5] bg-white p-2.5 shadow-[0_1px_2px_rgba(17,17,17,0.04)]">
                  <div className="relative aspect-square w-full overflow-hidden bg-white">
                    <Image
                      src={SITE_CONFIG.profileImagePath}
                      alt="Portrait of Mimtaj Hossain Sami"
                      fill
                      priority
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 384px, 420px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between border-t border-[#E5E5E5] px-1 pt-2.5 pb-1">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
                      {SITE_CONFIG.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#666666]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#2563EB]"
                      />
                      CSE Graduate
                    </span>
                  </figcaption>
                </figure>
              </div>
            </HeroReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
