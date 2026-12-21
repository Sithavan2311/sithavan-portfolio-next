import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ThreeDBackground from "@/components/ThreeDBackground";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sithavan-portfolio-next-one.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Sithavan S | Jr Software Engineer & Freelancer",
    template: "%s | Sithavan S",
  },
  description:
    "Developer portfolio for Sithavan S — Junior Software Engineer and Freelancer (8 months at Qiaben Technologies with Java, Spring Boot, React, Next.js, TypeScript, FHIR, plus Playwright and Postman QA automation).",
  keywords: [
    "Sithavan S",
    "Jr Software Engineer",
    "Freelancer",
    "QA Automation",
    "Java",
    "Spring Boot",
    "Next.js",
    "React",
    "Playwright",
    "Postman",
  ],
  openGraph: {
    title: "Sithavan S | Jr Software Engineer & Freelancer",
    description:
      "Junior Software Engineer and Freelancer experienced in Java, Spring Boot, React, Next.js, FHIR, and Playwright/Postman QA automation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#f8fbff] text-slate-800">
        <Suspense fallback={<AmbientBackdrop />}>
          <ThreeDBackground />
        </Suspense>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#0f294a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
