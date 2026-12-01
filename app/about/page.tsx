import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { AboutSectionBody } from "@/components/SectionBodies";

export const metadata: Metadata = {
  title: "About",
  description: "Professional summary and engineering background for Sithavan S.",
};

export default function AboutPage() {
  return (
    <PageShell
      currentPath="/about"
      eyebrow="About"
      title="Engineering Background"
      subtitle="Concise overview of my software engineering and QA automation background."
    >
      <AboutSectionBody />
    </PageShell>
  );
}
