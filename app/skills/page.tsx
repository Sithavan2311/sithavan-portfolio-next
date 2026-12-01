import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { SkillsSectionBody } from "@/components/SectionBodies";

export const metadata: Metadata = {
  title: "Skills",
  description: "Technical skills grouped by backend, frontend, databases, QA automation, and tooling.",
};

export default function SkillsPage() {
  return (
    <PageShell
      currentPath="/skills"
      eyebrow="Skills"
      title="Technical Skills"
      subtitle="Technologies used across production EHR development, academic work, and freelance QA automation."
    >
      <SkillsSectionBody />
    </PageShell>
  );
}
