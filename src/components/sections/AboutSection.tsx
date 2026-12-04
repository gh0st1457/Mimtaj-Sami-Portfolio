import { Layers, Cpu, Compass } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const ABOUT_PILLARS = [
  {
    title: "Technical Foundation",
    description:
      "Grounded in computer science principles, Python, APIs, web technologies, and relational database design.",
    icon: Layers,
  },
  {
    title: "AI & Digital Systems",
    description:
      "Focused on how language models, search engines, and automation tools connect into practical workflows.",
    icon: Cpu,
  },
  {
    title: "Analytical Problem Solving",
    description:
      "Approaching ambiguous business and technical challenges through structured research and clear systems thinking.",
    icon: Compass,
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#E5E5E5] bg-[#F7F7F7]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <FadeIn>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#2563EB]">
                01 / About
              </p>
              <h2
                id="about-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl"
              >
                A little{" "}
                <span className="font-serif font-normal italic">about me.</span>
              </h2>
            </FadeIn>
          </div>

          <div className="lg:col-span-8">
            <FadeIn delay={0.06}>
              <div className="space-y-5 text-base leading-relaxed text-[#333333] sm:text-[1.0625rem]">
                <p>
                  I&apos;m a Computer Science &amp; Engineering graduate with an
                  interest in building practical solutions through technology.
                </p>
                <p>
                  My interests extend beyond traditional software development.
                  I&apos;m particularly interested in how artificial
                  intelligence, SEO, automation, and business systems can work
                  together to solve real-world problems.
                </p>
                <p>
                  I enjoy researching new technologies, understanding
                  workflows, identifying inefficiencies, and exploring better
                  ways to accomplish tasks.
                </p>
                <p className="font-medium text-[#111111]">
                  My approach is analytical, practical, and focused on
                  continuous improvement.
                </p>
              </div>
            </FadeIn>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {ABOUT_PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <FadeIn key={pillar.title} delay={0.08 + index * 0.05}>
                    <div className="h-full border border-[#E5E5E5] bg-white p-6 shadow-[0_1px_2px_rgba(17,17,17,0.03)]">
                      <Icon
                        aria-hidden="true"
                        className="h-4 w-4 text-[#2563EB]"
                      />
                      <h3 className="mt-4 text-sm font-semibold tracking-tight text-[#111111]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                        {pillar.description}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
