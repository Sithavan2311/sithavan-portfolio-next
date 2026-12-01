import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DepthCard } from "@/components/DepthCard";
import PageShell from "@/components/PageShell";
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
          href="/#projects"
          className="interactive-link inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-sm font-medium text-sky-700 hover:text-sky-800 active:text-sky-900"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Projects Section</span>
        </Link>
        <Link
          href="/projects"
          className="interactive-link inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-sm font-medium text-slate-600 hover:text-sky-700 active:text-sky-800"
        >
          <span>All Projects</span>
        </Link>
      </div>

      <DepthCard className="interactive-card space-y-6 rounded-xl border border-sky-200/80 bg-white p-6">
        <div>
          <h2 className="text-base font-semibold text-sky-800">Overview</h2>
          <p className="mt-2 text-base leading-relaxed text-slate-700">{project.summary}</p>
        </div>

        <div>
          <h2 className="text-base font-semibold text-sky-800">Technologies Used</h2>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-900"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-base font-semibold text-sky-800">Contributions</h2>
          <ul className="mt-2.5 space-y-2.5">
            {project.contributions.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-700" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-md border border-sky-200 bg-sky-50/70 px-4 py-3 text-sm text-slate-700">
          <strong className="font-semibold text-sky-900">Repository &amp; Demo Availability:</strong>{" "}
          {project.availabilityNote}
        </div>
      </DepthCard>
    </PageShell>
  );
}
