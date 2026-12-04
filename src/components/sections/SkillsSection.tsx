import { Code2, Cpu, Search, Workflow } from "lucide-react";
import { SKILL_CATEGORIES, SkillIconKey } from "@/data/skills";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const ICON_MAP: Record<SkillIconKey, typeof Cpu> = {
  cpu: Cpu,
  search: Search,
  workflow: Workflow,
  code: Code2,
};

export function SkillsSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="border-b border-[#E5E5E5] bg-white"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <FadeIn>
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E5] pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#2563EB]">
                02 / Capabilities
              </p>
              <h2
                id="expertise-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl"
              >
                Skills &amp;{" "}
                <span className="font-serif font-normal italic">
                  Expertise.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#666666]">
              Core focus areas across AI workflows, search visibility,
              marketing operations, and computer science fundamentals.
            </p>
          </div>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = ICON_MAP[category.icon];
            return (
              <FadeIn key={category.number} delay={index * 0.05}>
                <article className="flex h-full flex-col border border-[#E5E5E5] bg-white p-6 transition-colors hover:border-[#111111]">
                  <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
                    <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#2563EB]">
                      CATEGORY {category.number}
                    </span>
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4 text-[#666666]"
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#111111]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                    {category.summary}
                  </p>

                  <ul className="mt-6 space-y-4 border-t border-[#E5E5E5] pt-5">
                    {category.items.map((item) => (
                      <li key={item.name}>
                        <p className="text-sm font-medium text-[#111111]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#666666]">
                          {item.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
