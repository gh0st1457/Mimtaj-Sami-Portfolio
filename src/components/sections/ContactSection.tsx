import { ArrowUpRight, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SITE_CONFIG } from "@/config/site";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { ContactForm } from "@/components/sections/ContactForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[#E5E5E5] bg-[#F7F7F7]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#2563EB]">
                06 / Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl"
              >
                Let&apos;s{" "}
                <span className="font-serif font-normal italic">connect.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#666666]">
                I&apos;m open to professional opportunities, collaborations, and
                interesting projects involving AI, technology, SEO, and
                automation.
              </p>

              <div className="mt-8 space-y-3 border-t border-[#E5E5E5] pt-7">
                <a
                  href={`mailto:${SITE_CONFIG.links.email}`}
                  className="flex items-center justify-between border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm transition-colors hover:border-[#111111]"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#2563EB]" />
                    <span className="font-medium text-[#111111]">Email</span>
                  </span>
                  <span className="truncate pl-4 font-mono text-xs text-[#666666]">
                    {SITE_CONFIG.links.email}
                  </span>
                </a>

                {SITE_CONFIG.links.linkedin && (
                  <a
                    href={SITE_CONFIG.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm transition-colors hover:border-[#111111]"
                  >
                    <span className="flex items-center gap-3">
                      <LinkedInIcon className="h-4 w-4 text-[#2563EB]" />
                      <span className="font-medium text-[#111111]">
                        LinkedIn
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#666666]" />
                  </a>
                )}

                {SITE_CONFIG.links.github && (
                  <a
                    href={SITE_CONFIG.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm transition-colors hover:border-[#111111]"
                  >
                    <span className="flex items-center gap-3">
                      <GitHubIcon className="h-4 w-4 text-[#2563EB]" />
                      <span className="font-medium text-[#111111]">GitHub</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#666666]" />
                  </a>
                )}

                <a
                  href={SITE_CONFIG.resumePath}
                  download={SITE_CONFIG.resumeFileName}
                  className="flex items-center justify-between border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm transition-colors hover:border-[#111111]"
                >
                  <span className="flex items-center gap-3">
                    <Download className="h-4 w-4 text-[#2563EB]" />
                    <span className="font-medium text-[#111111]">
                      Download Resume
                    </span>
                  </span>
                  <span className="font-mono text-xs text-[#666666]">PDF</span>
                </a>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7">
            <FadeIn delay={0.08}>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
