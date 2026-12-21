import Link from "next/link";
import type { ProjectItem } from "@/lib/portfolio-data";

interface ProjectActionLinksProps {
  project: ProjectItem;
  showViewProject?: boolean;
}

export default function ProjectActionLinks({
  project,
  showViewProject = true,
}: ProjectActionLinksProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {showViewProject && (
        <Link
          href={`/projects/${project.slug}`}
          className="interactive-btn inline-flex items-center gap-1.5 rounded-lg border border-blue-800 bg-gradient-to-b from-blue-700 to-[#0f294a] px-3.5 py-1.5 text-xs font-semibold text-white hover:from-blue-600 hover:to-blue-900"
        >
          <span>View Project</span>
          <span aria-hidden="true">→</span>
        </Link>
      )}

      {project.liveDemoUrl ? (
        <a
          href={project.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="interactive-btn inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-gradient-to-b from-white to-blue-50/70 px-3 py-1.5 text-xs font-semibold text-[#0f294a] hover:border-blue-300 hover:to-blue-100/70"
        >
          <span>Live Demo</span>
          <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <span
          aria-disabled="true"
          title={project.availabilityNote}
          className="inline-flex cursor-not-allowed items-center rounded-lg border border-slate-200 bg-slate-100/80 px-3 py-1.5 text-xs font-medium text-slate-500"
        >
          Live Demo (Private)
        </span>
      )}

      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="interactive-btn inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-gradient-to-b from-white to-blue-50/70 px-3 py-1.5 text-xs font-semibold text-[#0f294a] hover:border-blue-300 hover:to-blue-100/70"
        >
          <span>GitHub</span>
          <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <span
          aria-disabled="true"
          title={project.availabilityNote}
          className="inline-flex cursor-not-allowed items-center rounded-lg border border-slate-200 bg-slate-100/80 px-3 py-1.5 text-xs font-medium text-slate-500"
        >
          GitHub (Private)
        </span>
      )}
    </div>
  );
}
