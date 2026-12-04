import { EXPLORING_TOPICS } from "@/data/education";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function ExploringSection() {
  return (
    <section
      id="exploring"
      aria-labelledby="exploring-heading"
      className="border-b border-white/10 bg-[#111111] text-white"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <FadeIn>
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
                05 / Ongoing Focus
              </p>
              <h2
                id="exploring-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              >
                What I&apos;m{" "}
                <span className="font-serif font-normal italic">
                  Exploring.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-neutral-400">
              Areas where I am actively reading, prototyping, and deepening
              practical understanding.
            </p>
          </div>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
          {EXPLORING_TOPICS.map((topic, index) => (
            <FadeIn key={topic.number} delay={index * 0.04}>
              <div className="h-full bg-[#111111] p-7 transition-colors hover:bg-[#171717]">
                <span className="font-mono text-xs tracking-[0.14em] text-[#60A5FA]">
                  {topic.number}
                </span>
                <h3 className="mt-3 text-lg font-medium tracking-tight text-white">
                  {topic.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {topic.note}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
