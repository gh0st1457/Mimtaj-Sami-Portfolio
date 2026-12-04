import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_DATA } from "@/data/education";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[#E5E5E5] bg-white"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <FadeIn>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#2563EB]">
                04 / Academic Background
              </p>
              <h2
                id="education-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl"
              >
                Education.
              </h2>
            </FadeIn>
          </div>

          <div className="lg:col-span-8">
            <FadeIn delay={0.06}>
              <div className="border border-[#E5E5E5] bg-white p-7 sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E5E5] pb-6">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#2563EB]">
                      <GraduationCap className="h-4 w-4" />
                      <span>Undergraduate Degree</span>
                    </div>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#111111] sm:text-2xl">
                      {EDUCATION_DATA.degree}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-[#333333]">
                      {EDUCATION_DATA.institution}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-1.5 font-mono text-xs text-[#666666]">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                    {EDUCATION_DATA.location}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#666666]">
                      Relevant Technical Background
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#333333]">
                      {EDUCATION_DATA.technicalBackground.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 bg-[#2563EB]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#666666]">
                      Academic Projects
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#333333]">
                      {EDUCATION_DATA.academicProjects.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 bg-[#111111]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
