import type { Metadata } from "next";
import HomeView from "@/components/HomeView";

export const metadata: Metadata = {
  title: "Portfolio Home",
  description:
    "Entry page for Sithavan S — Junior Software Engineer and QA Automation portfolio.",
};

export default function PortfolioEntryPage() {
  return <HomeView />;
}
