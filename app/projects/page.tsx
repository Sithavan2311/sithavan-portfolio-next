import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { ProjectsSectionBody } from "@/components/SectionBodies";

export const metadata: Metadata = {
  title: "Projects",
  description: "Software engineering, QA automation, and academic projects by Sithavan S.",
};

export default function ProjectsPage() {
  return (
    <PageShell
      currentPath="/projects"
      eyebrow="Projects"
      title="Selected Projects"
      subtitle="Production healthcare work, freelance QA automation, and academic software engineering projects."
    >
      <ProjectsSectionBody />
    </PageShell>
  );
}
