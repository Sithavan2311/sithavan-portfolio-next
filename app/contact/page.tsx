import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { ContactSectionBody } from "@/components/SectionBodies";

export const metadata: Metadata = {
  title: "Contact",
  description: "Verified email, phone, GitHub, LinkedIn, and email draft inquiry for Sithavan S.",
};

export default function ContactPage() {
  return (
    <PageShell
      currentPath="/contact"
      eyebrow="Contact"
      title="Get in Touch"
      subtitle="Direct contact links and an email draft composer for hiring inquiries."
    >
      <ContactSectionBody />
    </PageShell>
  );
}
