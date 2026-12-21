import Link from "next/link";
import { DepthCard, DepthLinkCard } from "@/components/DepthCard";
import { EDUCATION, EXPERIENCES, PROFILE, PROJECTS } from "@/lib/portfolio-data";

export default function IntroView() {
  const freelanceRole = EXPERIENCES[0];
  const industryRole = EXPERIENCES[1];

  return (
    <div>
      {/* Full-Width 3D Navy & Blue Introduction Stage */}
      <section
        aria-labelledby="intro-heading"
        className="relative w-full overflow-hidden border-b border-blue-900/20 bg-gradient-to-br from-[#071327] via-[#0f294a] to-[#1e3a8a] text-white shadow-[0_24px_56px_-18px_rgba(12,31,61,0.45)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-radial from-sky-400/30 via-blue-500/10 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-radial from-blue-400/25 via-indigo-500/10 to-transparent blur-3xl"
        />

        <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-sky-100 backdrop-blur-xs">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{PROFILE.availability}</span>
              </p>

              <p className="mt-5 text-sm font-semibold tracking-wider text-sky-300 uppercase">
                Introduction · Software Engineering &amp; QA
              </p>
              <h1 id="intro-heading" className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Hi, I&apos;m {PROFILE.name}
              </h1>
              <p className="mt-2 text-lg font-semibold text-sky-200 sm:text-xl">{PROFILE.headline}</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-blue-100/90 sm:text-base">
                {PROFILE.intro}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/portfolio"
                  className="interactive-btn inline-flex items-center justify-center gap-2 rounded-full border border-sky-300/60 bg-gradient-to-b from-sky-400 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:from-sky-300 hover:to-blue-500"
                >
                  <span>Explore Full Portfolio</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/portfolio#projects"
                  className="interactive-btn inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20"
                >
                  View Projects
                </Link>
                <Link
                  href="/resume"
                  className="interactive-btn inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20"
                >
                  View Resume
                </Link>
                <Link
                  href="/contact"
                  className="interactive-btn inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20"
                >
                  Contact Me
                </Link>
              </div>

              <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-white/15 pt-5 sm:grid-cols-3">
                <div>
                  <dt className="text-[11px] font-semibold tracking-wider text-sky-200 uppercase">Industry</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-white">8 mos @ Qiaben Technologies</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-wider text-sky-200 uppercase">Freelance</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-white">Playwright &amp; Postman QA</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-wider text-sky-200 uppercase">Education</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-white">{EDUCATION[0].title}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <DepthCard
                tilt
                className="interactive-card-tilt relative rounded-2xl border border-white/20 bg-gradient-to-b from-white/15 to-white/5 p-6 text-white shadow-[0_28px_56px_-16px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md"
              >
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-300/40 bg-gradient-to-br from-sky-400 to-blue-700 text-xl font-bold text-white shadow-lg">
                      S
                    </div>
                    <div>
                      <p className="text-base font-bold text-white">{PROFILE.name}</p>
                      <p className="text-xs text-sky-200">{PROFILE.location}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-emerald-300/30 bg-emerald-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                    Open to Work
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <p className="text-[11px] font-semibold tracking-wider text-sky-200 uppercase">
                    Engineering &amp; QA Focus
                  </p>
                  <p className="text-sm leading-relaxed text-blue-50/90">
                    Building reliable Spring Boot &amp; Next.js applications alongside end-to-end Playwright and Postman
                    automation suites.
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {["Java", "Spring Boot", "Next.js", "TypeScript", "Playwright", "Postman", "PostgreSQL", "FHIR"].map(
                      (item) => (
                        <span
                          key={item}
                          className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-medium text-sky-100"
                        >
                          {item}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </DepthCard>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Entry Cards to Explore Portfolio Sections */}
      <section aria-labelledby="intro-sections-heading" className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-blue-200/70 pb-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">Portfolio Overview</p>
            <h2 id="intro-sections-heading" className="mt-1 text-2xl font-bold tracking-tight text-[#0f294a]">
              Where would you like to start?
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="interactive-link text-sm font-semibold text-blue-700 hover:text-[#0f294a]"
          >
            Open full 8-section portfolio →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <DepthLinkCard
            href="/portfolio#about"
            className="interactive-card-link group rounded-2xl border border-blue-200/80 p-5"
          >
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">About Me</p>
            <h3 className="mt-1.5 text-base font-semibold text-[#0f294a] group-hover:text-blue-800">
              Engineering Background
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Full-stack EHR engineering, JWT/FHIR integration, and QA focus.
            </p>
          </DepthLinkCard>

          <DepthLinkCard
            href="/portfolio#experience"
            className="interactive-card-link group rounded-2xl border border-blue-200/80 p-5"
          >
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">Experience</p>
            <h3 className="mt-1.5 text-base font-semibold text-[#0f294a] group-hover:text-blue-800">
              {freelanceRole.mode} &amp; {industryRole.role}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              8 months at Qiaben Technologies plus active freelance QA projects.
            </p>
          </DepthLinkCard>

          <DepthLinkCard
            href="/portfolio#projects"
            className="interactive-card-link group rounded-2xl border border-blue-200/80 p-5"
          >
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">Projects</p>
            <h3 className="mt-1.5 text-base font-semibold text-[#0f294a] group-hover:text-blue-800">
              {PROJECTS.length} Documented Projects
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              EHR Platform, Brownie Heaven QA Suite, Campus Recruitment &amp; ML app.
            </p>
          </DepthLinkCard>

          <DepthLinkCard
            href="/resume"
            className="interactive-card-link group rounded-2xl border border-blue-200/80 p-5"
          >
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">Resume</p>
            <h3 className="mt-1.5 text-base font-semibold text-[#0f294a] group-hover:text-blue-800">
              Verified Resume
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Structured resume summary ready to review or print/save as PDF.
            </p>
          </DepthLinkCard>
        </div>
      </section>
    </div>
  );
}
