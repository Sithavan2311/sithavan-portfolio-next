import Link from "next/link";
import { Suspense } from "react";
import { DepthLinkCard } from "@/components/DepthCard";
import IntroHeroCanvas from "@/components/IntroHeroCanvas";
import MaskedLine from "@/components/MaskedLine";
import { EXPERIENCES, PROFILE, PROJECTS } from "@/lib/portfolio-data";

export default function IntroView() {
  const freelanceRole = EXPERIENCES[0];
  const industryRole = EXPERIENCES[1];

  return (
    <div>
      {/* Full-Width 3D Navy & Blue Introduction Stage */}
      <section
        aria-labelledby="intro-heading"
        className="intro-stage-enter relative w-full overflow-hidden border-b border-blue-900/20 bg-gradient-to-br from-[#071327] via-[#0f294a] to-[#1e3a8a] text-white shadow-[0_24px_56px_-18px_rgba(12,31,61,0.45)]"
      >
        <Suspense fallback={null}>
          <IntroHeroCanvas />
        </Suspense>
        <div
          aria-hidden="true"
          className="intro-glow-drift pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-radial from-sky-400/30 via-blue-500/10 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="intro-glow-drift pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-radial from-blue-400/25 via-indigo-500/10 to-transparent blur-3xl"
        />

        <div className="relative mx-auto flex max-w-5xl items-center justify-center px-4 py-20 text-center sm:px-6 sm:py-28">
          <h1 id="intro-heading" className="intro-rise-2 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Hi, I&apos;m {PROFILE.name}
          </h1>
        </div>
      </section>

      {/* 3D Entry Cards to Explore Portfolio Sections */}
      <section aria-labelledby="intro-sections-heading" className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="intro-rise-4 mb-8 flex justify-center">
          <Link
            href="/portfolio"
            className="interactive-btn inline-flex items-center justify-center gap-2 rounded-full border border-sky-300/50 bg-gradient-to-b from-sky-400 to-blue-600 px-7 py-3 text-sm font-semibold text-white hover:from-sky-300 hover:to-blue-500"
          >
            <span>Portfolio</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="intro-rise-5 border-b border-sky-300/20 pb-4">
          <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">Portfolio Overview</p>
          <h2 id="intro-sections-heading" className="mt-1 text-2xl font-bold tracking-tight text-white">
            Where would you like to start?
          </h2>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <DepthLinkCard
            href="/portfolio#about"
            className="intro-card-1 interactive-card-link group rounded-2xl border border-blue-200/80 p-5"
          >
            <MaskedLine auto delayMs={1000}>
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">About Me</p>
            </MaskedLine>
            <MaskedLine auto delayMs={1120}>
              <h3 className="mt-1.5 text-base font-semibold text-[#0f294a] group-hover:text-blue-800">
                Engineering Background
              </h3>
            </MaskedLine>
            <MaskedLine auto delayMs={1240}>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Full-stack EHR engineering, JWT/FHIR integration, and QA focus.
              </p>
            </MaskedLine>
          </DepthLinkCard>

          <DepthLinkCard
            href="/portfolio#experience"
            className="intro-card-2 interactive-card-link group rounded-2xl border border-blue-200/80 p-5"
          >
            <MaskedLine auto delayMs={1120}>
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">Experience</p>
            </MaskedLine>
            <MaskedLine auto delayMs={1240}>
              <h3 className="mt-1.5 text-base font-semibold text-[#0f294a] group-hover:text-blue-800">
                {freelanceRole.mode} &amp; {industryRole.role}
              </h3>
            </MaskedLine>
            <MaskedLine auto delayMs={1360}>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                8 months at Qiaben Technologies plus active freelance QA projects.
              </p>
            </MaskedLine>
          </DepthLinkCard>

          <DepthLinkCard
            href="/portfolio#projects"
            className="intro-card-3 interactive-card-link group rounded-2xl border border-blue-200/80 p-5"
          >
            <MaskedLine auto delayMs={1240}>
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">Projects</p>
            </MaskedLine>
            <MaskedLine auto delayMs={1360}>
              <h3 className="mt-1.5 text-base font-semibold text-[#0f294a] group-hover:text-blue-800">
                {PROJECTS.length} Documented Projects
              </h3>
            </MaskedLine>
            <MaskedLine auto delayMs={1480}>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                EHR Platform, Brownie Heaven QA Suite, Campus Recruitment &amp; ML app.
              </p>
            </MaskedLine>
          </DepthLinkCard>

          <DepthLinkCard
            href="/resume"
            className="intro-card-4 interactive-card-link group rounded-2xl border border-blue-200/80 p-5"
          >
            <MaskedLine auto delayMs={1360}>
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">Resume</p>
            </MaskedLine>
            <MaskedLine auto delayMs={1480}>
              <h3 className="mt-1.5 text-base font-semibold text-[#0f294a] group-hover:text-blue-800">
                Verified Resume
              </h3>
            </MaskedLine>
            <MaskedLine auto delayMs={1600}>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Structured resume summary ready to review or print/save as PDF.
              </p>
            </MaskedLine>
          </DepthLinkCard>
        </div>
      </section>
    </div>
  );
}
