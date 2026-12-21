import Link from "next/link";
import { DepthLinkCard } from "@/components/DepthCard";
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
      : "section-anchor bg-white/80 backdrop-blur-[2px]";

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
      {/* 01 · Home / Introduction */}
      <section id="home" aria-labelledby="home-heading" className="section-anchor bg-white/75 backdrop-blur-[2px]">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-gradient-to-b from-white to-blue-50/80 px-3.5 py-1 text-xs font-semibold text-[#0f294a] shadow-xs">
            <span className="h-2 w-2 shrink-0 rounded-full bg-blue-700" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </p>

          <h1 id="home-heading" className="mt-5 text-4xl font-bold tracking-tight text-[#0f294a] sm:text-5xl">
            {PROFILE.name}
          </h1>
          <p className="mt-2 text-lg font-semibold text-blue-800 sm:text-xl">{PROFILE.headline}</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700">{PROFILE.intro}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="interactive-btn inline-flex items-center justify-center rounded-lg border border-blue-800 bg-gradient-to-b from-blue-700 to-[#0f294a] px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-600 hover:to-blue-900"
            >
              View Projects
            </a>
            <a
              href="#resume"
              className="interactive-btn inline-flex items-center justify-center rounded-lg border border-blue-200 bg-gradient-to-b from-white to-blue-50/70 px-5 py-2.5 text-sm font-semibold text-[#0f294a] hover:border-blue-300 hover:to-blue-100/70"
            >
              View Resume
            </a>
            <a
              href="#contact"
              className="interactive-btn inline-flex items-center justify-center rounded-lg border border-blue-200 bg-gradient-to-b from-white to-blue-50/70 px-5 py-2.5 text-sm font-semibold text-[#0f294a] hover:border-blue-300 hover:to-blue-100/70"
            >
              Contact Me
            </a>
          </div>

          <dl className="interactive-card mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-blue-200/80 p-5 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold tracking-wide text-blue-800 uppercase">Experience &amp; Freelance</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                8 months at Qiaben Technologies · Active Freelancer
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-blue-800 uppercase">Primary Stack</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                Java, Spring Boot, React, Next.js, Playwright
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-blue-800 uppercase">Education &amp; Location</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {EDUCATION[0].title} · {PROFILE.location}
              </dd>
            </div>
          </dl>

          <div className="mt-10">
            <h2 className="text-lg font-semibold tracking-tight text-[#0f294a]">Quick Navigation</h2>
            <p className="mt-1 text-sm text-slate-600">
              Scroll smoothly through each connected section below, or jump directly to a topic.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <DepthLinkCard
                href="#experience"
                className="interactive-card-link group rounded-2xl border border-blue-200/80 p-5"
              >
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">03 · Experience</p>
                <h3 className="mt-1 text-base font-semibold text-[#0f294a] group-hover:text-blue-800">
                  {freelanceRole.mode}: {freelanceRole.role} &amp; {industryRole.role}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Active freelance Playwright &amp; Postman QA automation plus 8 months building full-stack EHR software
                  (Java, Spring Boot, Next.js, FHIR) at {industryRole.organization}.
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
                  Production EHR platform, Brownie Heaven E2E/API test suite, Campus Recruitment System, and ML
                  prediction app.
                </p>
              </DepthLinkCard>
            </div>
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
      </section>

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
