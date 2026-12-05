"use client";

import { useState } from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import {
  FEATURED_PROJECTS,
  ProjectItem,
  ProjectStatus,
} from "@/data/projects";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const STATUS_ORDER: ProjectStatus[] = [
  "Completed",
  "Academic",
  "Experimental",
  "Conceptual",
];

/**
 * Only offer filters for statuses that actually have projects behind them, so
 * the filter row never grows a button that can only ever show an empty state.
 * Derived rather than hardcoded to keep it in sync with the project data.
 */
const STATUS_FILTERS: Array<"All" | ProjectStatus> = [
  "All",
  ...STATUS_ORDER.filter((status) =>
    FEATURED_PROJECTS.some((project) => project.status === status)
  ),
];

function getStatusBadgeStyle(status: ProjectStatus): string {
  switch (status) {
    case "Completed":
      return "border-[#111111] bg-[#111111] text-white";
    case "Academic":
      return "border-[#2563EB]/30 bg-[#2563EB]/5 text-[#2563EB]";
    case "Experimental":
      return "border-[#111111]/20 bg-[#F7F7F7] text-[#111111]";
    case "Conceptual":
    default:
      return "border-[#E5E5E5] bg-[#F7F7F7] text-[#666666]";
  }
}

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="flex h-full flex-col justify-between border border-[#E5E5E5] bg-white p-7 transition-colors hover:border-[#111111] sm:p-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5E5] pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#2563EB]">
              PROJECT {project.number}
            </span>
            <span className="text-xs text-[#666666]">/</span>
            <span className="text-xs font-medium text-[#666666]">
              {project.category}
            </span>
          </div>

          <span
            className={`inline-flex items-center border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.1em] ${getStatusBadgeStyle(
              project.status
            )}`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#111111]">
          {project.name}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#333333] sm:text-base">
          {project.description}
        </p>

        <dl className="mt-6 space-y-4 border-t border-[#E5E5E5] pt-5 text-sm">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#666666]">
              Problem / Objective
            </dt>
            <dd className="mt-1 leading-relaxed text-[#333333]">
              {project.problemOrObjective}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#666666]">
              Approach
            </dt>
            <dd className="mt-1 leading-relaxed text-[#333333]">
              {project.approach}
            </dd>
          </div>
        </dl>

        {project.highlights && project.highlights.length > 0 && (
          <div className="mt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#666666]">
              Key Components
            </p>
            <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-2 text-sm text-[#333333]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 bg-[#2563EB]"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-7 border-t border-[#E5E5E5] pt-5">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-1 font-mono text-[11px] text-[#333333]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#111111] transition-colors hover:text-[#2563EB]"
            >
              <span>Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#111111] transition-colors hover:text-[#2563EB]"
            >
              <span>Live Preview</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {!project.repoUrl && !project.demoUrl && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#666666]">
              <FileText className="h-3.5 w-3.5" />
              <span>
                {project.status} case study — public link not yet published
              </span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [selectedStatus, setSelectedStatus] = useState<"All" | ProjectStatus>(
    "All"
  );

  const visibleProjects =
    selectedStatus === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.status === selectedStatus);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#E5E5E5] bg-[#F7F7F7]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <FadeIn>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E5E5E5] pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#2563EB]">
                03 / Selected Work
              </p>
              <h2
                id="projects-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl"
              >
                Featured{" "}
                <span className="font-serif font-normal italic">Projects.</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#666666]">
                Selected work across machine learning, full-stack web, and
                ongoing computer vision research — each entry labelled by its
                real status and linked to source where it exists.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects by status"
              className="flex flex-wrap gap-2"
            >
              {STATUS_FILTERS.map((filter) => {
                const active = selectedStatus === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSelectedStatus(filter)}
                    aria-pressed={active}
                    className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                      active
                        ? "border-[#111111] bg-[#111111] text-white"
                        : "border-[#E5E5E5] bg-white text-[#666666] hover:border-[#111111] hover:text-[#111111]"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {visibleProjects.length === 0 ? (
          <div className="mt-10 border border-dashed border-[#E5E5E5] bg-white px-6 py-14 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#666666]">
              No projects with this status yet
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#666666]">
              Nothing here is being labelled to fill space. Switch back to{" "}
              <button
                type="button"
                onClick={() => setSelectedStatus("All")}
                className="font-medium text-[#111111] underline decoration-[#2563EB] underline-offset-4 hover:text-[#2563EB]"
              >
                All
              </button>{" "}
              to see the full set.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {visibleProjects.map((project, index) => (
              <FadeIn key={project.id} delay={index * 0.05}>
                <ProjectCard project={project} />
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
