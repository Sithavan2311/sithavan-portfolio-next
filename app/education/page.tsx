import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { EducationSectionBody } from "@/components/SectionBodies";

export const metadata: Metadata = {
  title: "Education",
  description: "Academic qualifications and technical training for Sithavan S.",
};

export default function EducationPage() {
  return (
    <PageShell
      currentPath="/education"
      eyebrow="Education & Training"
      title="Academic Qualifications & Training"
      subtitle="Degree coursework, practical full-stack training, and secondary schooling."
    >
      <EducationSectionBody />
    </PageShell>
  );
}
