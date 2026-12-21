import Link from "next/link";
import { DepthCard, DepthLinkCard } from "@/components/DepthCard";
import ScrollReveal from "@/components/ScrollReveal";
import {
  AboutSectionBody,
  ContactSectionBody,
  EducationSectionBody,
  ExperienceSectionBody,
  ProjectsSectionBody,
  ResumeSectionBody,
  SkillsSectionBody,
} from "@/components/SectionBodies";
import { EDUCATION, EXPERIENCES, PROFILE, PROJECTS } from "@/lib/portfolio-data";

interface SectionBandProps {
  id: string;
  step: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  tone: "white" | "blue";
  nextHref?: string;
  nextLabel?: string;
  standaloneHref?: string;
  children: React.ReactNode;
}

function SectionBand({
  id,
  step,
  eyebrow,
  title,
  subtitle,
  tone,
  nextHref,
  nextLabel,
  standaloneHref,
  children,
}: SectionBandProps) {
  const bandClass =
    tone === "blue"
      ? "section-anchor border-y border-blue-100/90 bg-blue-50/45 backdrop-blur-[2px]"
      : "section-anchor bg-white/75 backdrop-blur-[2px]";

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={bandClass}>
      <ScrollReveal className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-blue-200/70 pb-5">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              {step} · {eyebrow}
            </p>
            <h2 id={`${id}-heading`} className="mt-1 text-2xl font-bold tracking-tight text-[#0f294a] sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{subtitle}</p>
          </div>
          {standaloneHref && (
            <Link
              href={standaloneHref}
              className="interactive-link rounded-md px-2 py-1 text-xs font-semibold text-blue-700 hover:text-[#0f294a]"
            >
              Open standalone page →
            </Link>
          )}
        </div>

        {children}

        {nextHref && nextLabel && (
          <div className="mt-10 flex justify-end border-t border-blue-100 pt-5">
            <a
              href={nextHref}
              className="interactive-link inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-semibold text-blue-700 hover:text-[#0f294a]"
            >
              <span>Continue to {nextLabel}</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        )}
      </ScrollReveal>
    </section>
  );
}

export default function HomeView() {
  const freelanceRole = EXPERIENCES[0];
  const industryRole = EXPERIENCES[1];

  return (
    <div>
      {/* 01 · Home / Introduction (Full-Width Split Reference Hero) */}
      <section
        id="home"
        aria-labelledby="home-heading"
        className="section-anchor relative w-full overflow-hidden border-b border-blue-900/20 bg-gradient-to-br from-[#071327] via-[#0f294a] to-[#1e3a8a] text-white shadow-[0_24px_56px_-18px_rgba(12,31,61,0.45)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-radial from-sky-400/30 via-blue-500/10 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-radial from-blue-400/25 via-indigo-500/10 to-transparent blur-3xl"
        />

        <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-sky-100 backdrop-blur-xs">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>{PROFILE.availability}</span>
                </p>

                <h1 id="home-heading" className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {PROFILE.name}
                </h1>
                <p className="mt-2 text-lg font-semibold text-sky-200 sm:text-xl">{PROFILE.headline}</p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-blue-100/90 sm:text-base">
                  {PROFILE.intro}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#contact"
                    className="interactive-btn inline-flex items-center justify-center gap-1.5 rounded-full border border-sky-300/60 bg-gradient-to-b from-sky-400 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-sky-300 hover:to-blue-500"
                  >
                    <span>Contact Me</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href="#projects"
                    className="interactive-btn inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20"
                  >
                    View Projects
                  </a>
                  <a
                    href="#resume"
                    className="interactive-btn inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20"
                  >
                    View Resume
                  </a>
                </div>

                <dl className="mt-8 grid grid-cols-1 gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-sky-200 uppercase">Experience</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-white">8 mos Qiaben · Freelancer</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-sky-200 uppercase">Core Stack</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-white">Java, Spring Boot, Next.js</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-sky-200 uppercase">Location</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-white">{PROFILE.location}</dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-5">
                <DepthCard
                  tilt
                  className="interactive-card-tilt relative rounded-2xl border border-white/20 bg-gradient-to-b from-white/15 to-white/5 p-6 text-white shadow-[0_24px_48px_-14px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-md"
                >
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-300/40 bg-gradient-to-br from-sky-400 to-blue-700 text-lg font-bold text-white shadow-md">
                        S
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">{PROFILE.name}</p>
                        <p className="text-xs text-sky-200">{EDUCATION[0].title}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-emerald-300/30 bg-emerald-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                      Open to Work
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-sky-200 uppercase">
                        Production &amp; QA Focus
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-blue-50/90">
                        Full-stack Electronic Health Record (EHR) systems, FHIR adapters, JWT auth, and Playwright +
                        Postman test automation.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {["Java", "Spring Boot", "Next.js", "TypeScript", "Playwright", "Postman", "PostgreSQL"].map(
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

      {/* 3D Showcase Strip / Quick Navigation */}
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <h2 className="text-lg font-semibold tracking-tight text-[#0f294a]">Quick Showcase</h2>
            <p className="mt-1 text-sm text-slate-600">
              Jump directly to work history, documented projects, resume, or contact details.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <DepthLinkCard
                href="#experience"
                className="interactive-card-link group rounded-2xl border border-blue-200/80 p-5"
              >
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">03 · Experience</p>
                <h3 className="mt-1 text-base font-semibold text-[#0f294a] group-hover:text-blue-800">
                  {freelanceRole.mode} &amp; {industryRole.role}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Playwright &amp; Postman QA automation plus 8 months building EHR software at{" "}
                  {industryRole.organization}.
                </p>
              </DepthLinkCard>

              <DepthLinkCard
                href="#projects"
                className="interactive-card-link group rounded-2xl border border-blue-200/80 p-5"
              >
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">05 · Projects</p>
                <h3 className="mt-1 text-base font-semibold text-[#0f294a] group-hover:text-blue-800">
                  {PROJECTS.length} Documented Projects
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Production EHR platform, Brownie Heaven E2E/API suite, Campus Recruitment System, and ML app.
                </p>
              </DepthLinkCard>

              <DepthLinkCard
                href="#resume"
                className="interactive-card-link group rounded-2xl border border-blue-200/80 p-5 sm:col-span-2 lg:col-span-1"
              >
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">07 · Resume</p>
                <h3 className="mt-1 text-base font-semibold text-[#0f294a] group-hover:text-blue-800">
                  Verified Resume Summary
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Review full credentials, print or save as PDF, and connect directly for hiring inquiries.
                </p>
              </DepthLinkCard>
            </div>

          <div className="mt-10 flex justify-end border-t border-blue-100 pt-5">
            <a
              href="#about"
              className="interactive-link inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-semibold text-blue-700 hover:text-[#0f294a]"
            >
              <span>Continue to About Me</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
      </div>

      {/* 02 · About Me */}
      <SectionBand
        id="about"
        step="02"
        eyebrow="About Me"
        title="Engineering Background"
        subtitle="Concise overview of my software engineering and QA automation background."
        tone="blue"
        nextHref="#experience"
        nextLabel="Experience & Freelance Work"
        standaloneHref="/about"
      >
        <AboutSectionBody contactHref="#contact" />
      </SectionBand>

      {/* 03 · Experience and Freelance Work */}
      <SectionBand
        id="experience"
        step="03"
        eyebrow="Experience & Freelance Work"
        title="Work & Internship History"
        subtitle="Roles listed in reverse chronological order across software engineering, QA automation, and internship training."
        tone="white"
        nextHref="#skills"
        nextLabel="Skills"
        standaloneHref="/experience"
      >
        <ExperienceSectionBody />
      </SectionBand>

      {/* 04 · Skills */}
      <SectionBand
        id="skills"
        step="04"
        eyebrow="Skills"
        title="Technical Skills"
        subtitle="Technologies used across production EHR development, academic work, and freelance QA automation."
        tone="blue"
        nextHref="#projects"
        nextLabel="Projects"
        standaloneHref="/skills"
      >
        <SkillsSectionBody />
      </SectionBand>

      {/* 05 · Projects */}
      <SectionBand
        id="projects"
        step="05"
        eyebrow="Projects"
        title="Selected Projects"
        subtitle="Production healthcare work, freelance QA automation, and academic software engineering projects."
        tone="white"
        nextHref="#education"
        nextLabel="Education"
        standaloneHref="/projects"
      >
        <ProjectsSectionBody />
      </SectionBand>

      {/* 06 · Education */}
      <SectionBand
        id="education"
        step="06"
        eyebrow="Education"
        title="Academic Qualifications & Training"
        subtitle="Degree coursework, practical full-stack training, and secondary schooling."
        tone="blue"
        nextHref="#resume"
        nextLabel="Resume"
        standaloneHref="/education"
      >
        <EducationSectionBody />
      </SectionBand>

      {/* 07 · Resume */}
      <SectionBand
        id="resume"
        step="07"
        eyebrow="Resume"
        title="Resume Summary"
        subtitle="Structured overview compiled from verified portfolio profile details."
        tone="white"
        nextHref="#contact"
        nextLabel="Contact"
        standaloneHref="/resume"
      >
        <ResumeSectionBody contactHref="#contact" showStandaloneResumeLink />
      </SectionBand>

      {/* 08 · Contact */}
      <SectionBand
        id="contact"
        step="08"
        eyebrow="Contact"
        title="Get in Touch"
        subtitle="Direct contact links and an inquiry form for engineering and QA opportunities."
        tone="blue"
        standaloneHref="/contact"
      >
        <ContactSectionBody />
      </SectionBand>
    </div>
  );
}
