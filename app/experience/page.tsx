import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { ExperienceSectionBody } from "@/components/SectionBodies";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work experience in software engineering and QA automation.",
};

export default function ExperiencePage() {
  return (
    <PageShell
      currentPath="/experience"
      eyebrow="Experience"
      title="Work & Internship History"
      subtitle="Roles listed in reverse chronological order across software engineering, QA automation, and internship training."
    >
      <ExperienceSectionBody />
    </PageShell>
  );
}
