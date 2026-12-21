import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DepthCard } from "@/components/DepthCard";
import MaskedLine from "@/components/MaskedLine";
import PageShell from "@/components/PageShell";
import ProjectActionLinks from "@/components/ProjectActionLinks";
import { PROJECTS } from "@/lib/portfolio-data";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) {
    notFound();
  }

  return (
    <PageShell
      currentPath="/projects"
      eyebrow={project.category}
      title={project.title}
      subtitle={project.context}
    >
      <div className="mb-6 flex flex-wrap gap-4">
        <Link
          href="/portfolio#projects"
          className="interactive-link inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-sm font-medium text-sky-300 hover:text-white"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Projects Section</span>
        </Link>
        <Link
          href="/projects"
          className="interactive-link inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-sm font-medium text-slate-300 hover:text-sky-300"
        >
          <span>All Projects</span>
        </Link>
      </div>

      <DepthCard tilt className="interactive-card space-y-6 rounded-2xl border border-blue-200/80 p-6">
        <div>
          <h2 className="text-base font-semibold text-[#0f294a]">Overview</h2>
          <MaskedLine auto delayMs={120}>
            <p className="mt-2 text-base leading-relaxed text-slate-700">{project.summary}</p>
          </MaskedLine>
        </div>

        <div>
          <h2 className="text-base font-semibold text-[#0f294a]">Technologies Used</h2>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-medium text-[#0f294a]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-base font-semibold text-[#0f294a]">Contributions</h2>
          <ul className="mt-2.5 space-y-2.5">
            {project.contributions.map((point, idx) => (
              <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" aria-hidden="true" />
                <MaskedLine as="span" auto delayMs={200 + idx * 160}>
                  {point}
                </MaskedLine>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50/60 px-4 py-3 text-sm text-slate-700">
          <strong className="font-semibold text-[#0f294a]">Repository &amp; Demo Availability:</strong>{" "}
          {project.availabilityNote}
        </div>

        <div className="border-t border-blue-100 pt-4">
          <ProjectActionLinks project={project} showViewProject={false} />
        </div>
      </DepthCard>
    </PageShell>
  );
}
