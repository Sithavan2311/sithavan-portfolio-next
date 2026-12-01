import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { ResumeSectionBody } from "@/components/SectionBodies";

export const metadata: Metadata = {
  title: "Resume",
  description: "Structured resume summary for Sithavan S — Junior Software Engineer & QA Automation.",
};

export default function ResumePage() {
  return (
    <PageShell
      currentPath="/resume"
      eyebrow="Resume"
      title="Resume Summary"
      subtitle="Structured overview compiled from verified portfolio profile details."
    >
      <ResumeSectionBody />
    </PageShell>
  );
}
