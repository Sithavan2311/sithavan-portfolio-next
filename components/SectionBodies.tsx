import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { DepthCard } from "@/components/DepthCard";
import MaskedLine from "@/components/MaskedLine";
import PrintButton from "@/components/PrintButton";
import ProjectActionLinks from "@/components/ProjectActionLinks";
import {
  CONTACT_LINKS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/lib/portfolio-data";

export function AboutSectionBody({ contactHref = "/contact" }: { contactHref?: string }) {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <DepthCard className="interactive-card space-y-4 rounded-2xl border border-blue-200/80 p-6 lg:col-span-2">
        {PROFILE.aboutParagraphs.map((paragraph, idx) => (
          <MaskedLine key={paragraph} as="p" delayMs={idx * 160} className="text-base leading-relaxed text-slate-700">
            {paragraph}
          </MaskedLine>
        ))}

        <div className="border-t border-blue-100 pt-5">
          <h3 className="text-sm font-semibold tracking-wide text-[#0f294a] uppercase">Core Areas</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {PROFILE.coreAreas.map((area, idx) => (
              <li key={area} className="flex items-start gap-2.5 text-sm text-slate-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" aria-hidden="true" />
                <MaskedLine as="span" delayMs={240 + idx * 80}>
                  {area}
                </MaskedLine>
              </li>
            ))}
          </ul>
        </div>
      </DepthCard>

      <DepthCard as="aside" className="interactive-card space-y-4 rounded-2xl border border-blue-200/80 p-6">
        <h3 className="text-sm font-semibold tracking-wide text-[#0f294a] uppercase">Quick Details</h3>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-xs font-medium text-slate-600">Current Work</dt>
            <dd className="mt-0.5 font-medium text-slate-900">Active Freelancer · Open to Full-Time &amp; Freelance</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-600">Location</dt>
            <dd className="mt-0.5 font-medium text-slate-900">{PROFILE.location}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-600">Target Roles</dt>
            <dd className="mt-0.5 font-medium text-slate-900">{PROFILE.headline}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-600">Education</dt>
            <dd className="mt-0.5 font-medium text-slate-900">B.Tech in Information Technology</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-600">Languages</dt>
            <dd className="mt-0.5 font-medium text-slate-900">{PROFILE.languages}</dd>
          </div>
        </dl>

        <div className="border-t border-blue-100 pt-4">
          <Link
            href={contactHref}
            className="interactive-btn inline-flex w-full items-center justify-center rounded-lg border border-blue-800 bg-gradient-to-b from-blue-700 to-[#0f294a] px-4 py-2.5 text-sm font-semibold text-white hover:from-blue-600 hover:to-blue-900"
          >
            Get in Touch
          </Link>
        </div>
      </DepthCard>
    </div>
  );
}

export function ExperienceSectionBody() {
  return (
    <ol className="space-y-6">
      {EXPERIENCES.map((exp) => (
        <DepthCard
          as="li"
          key={exp.id}
          className="interactive-card rounded-2xl border border-blue-200/80 p-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-xl font-semibold text-[#0f294a]">{exp.role}</h3>
              <p className="mt-0.5 text-sm font-medium text-slate-800">{exp.organization}</p>
            </div>
            <p className="text-sm font-semibold text-blue-700">
              {exp.period} · {exp.mode}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {exp.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-blue-200 bg-blue-50/80 px-2.5 py-1 text-xs font-medium text-[#0f294a]"
              >
                {tech}
              </span>
            ))}
          </div>

          <ul className="mt-5 space-y-2.5">
            {exp.responsibilities.map((item, idx) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" aria-hidden="true" />
                <MaskedLine as="span" delayMs={idx * 160}>
                  {item}
                </MaskedLine>
              </li>
            ))}
          </ul>
        </DepthCard>
      ))}
    </ol>
  );
}

export function SkillsSectionBody() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {SKILL_GROUPS.map((group) => (
        <DepthCard
          as="section"
          key={group.area}
          className="interactive-card rounded-2xl border border-blue-200/80 p-6"
        >
          <h3 className="text-lg font-semibold text-[#0f294a]">{group.area}</h3>
          <p className="mt-1 text-sm text-slate-600">{group.summary}</p>
          <ul className="mt-4 divide-y divide-blue-100">
            {group.items.map((item, idx) => (
              <li key={item.name} className="py-2.5 first:pt-0 last:pb-0">
                <MaskedLine delayMs={idx * 110}>
                  <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                  {item.context && <p className="mt-0.5 text-xs text-slate-600">{item.context}</p>}
                </MaskedLine>
              </li>
            ))}
          </ul>
        </DepthCard>
      ))}
    </div>
  );
}

export function ProjectsSectionBody() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {PROJECTS.map((project) => (
        <DepthCard
          as="article"
          tilt
          key={project.slug}
          className="interactive-card flex flex-col justify-between rounded-2xl border border-blue-200/80 p-6"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-wide text-blue-700 uppercase">
                {project.category}
              </span>
              <span className="text-xs text-slate-600">{project.context}</span>
            </div>

            <MaskedLine delayMs={100}>
              <h3 className="mt-2 text-xl font-semibold text-[#0f294a]">{project.title}</h3>
            </MaskedLine>
            <MaskedLine delayMs={220}>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{project.summary}</p>
            </MaskedLine>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-blue-200 bg-blue-50/80 px-2.5 py-0.5 text-xs font-medium text-[#0f294a]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-blue-100 pt-4">
            <ProjectActionLinks project={project} />
          </div>
        </DepthCard>
      ))}
    </div>
  );
}

export function EducationSectionBody() {
  return (
    <>
      <div className="space-y-4">
        {EDUCATION.map((item) => (
          <DepthCard
            as="article"
            key={item.title}
            className="interactive-card rounded-2xl border border-blue-200/80 p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-md border border-blue-200 bg-blue-50/80 px-2.5 py-0.5 text-xs font-semibold text-[#0f294a]">
                {item.kind}
              </span>
              <span className="text-sm font-semibold text-blue-700">{item.period}</span>
            </div>
            <MaskedLine delayMs={100}>
              <h3 className="mt-3 text-lg font-semibold text-[#0f294a]">{item.title}</h3>
              <p className="mt-0.5 text-sm font-medium text-slate-800">{item.institution}</p>
            </MaskedLine>
            <MaskedLine delayMs={240}>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{item.detail}</p>
            </MaskedLine>
          </DepthCard>
        ))}
      </div>

      <p className="interactive-card mt-6 rounded-xl border border-blue-200/80 px-5 py-4 text-sm text-slate-700">
        No separate third-party certifications are listed in the current profile data; Qspiders is listed accurately as
        a training program.
      </p>
    </>
  );
}

export function ResumeSectionBody({
  contactHref = "/contact",
  showStandaloneResumeLink = false,
}: {
  contactHref?: string;
  showStandaloneResumeLink?: boolean;
}) {
  return (
    <>
      <div className="interactive-card mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200/80 px-5 py-4 text-sm text-slate-900">
        <p className="max-w-xl">
          {PROFILE.hasResumePdf ? (
            <>
              <strong>Resume Ready:</strong> View the full summary below, open the dedicated resume page, or download
              the PDF copy.
            </>
          ) : (
            <>
              <strong>PDF Download Pending:</strong> No PDF file is stored in this repository yet. You can print or
              save this verified summary as PDF, or{" "}
              <Link
                href={contactHref}
                className="interactive-link inline-block rounded font-semibold text-blue-700 underline underline-offset-2 hover:text-[#0f294a]"
              >
                request the PDF via Contact
              </Link>
              .
            </>
          )}
        </p>

        <div className="no-print flex flex-wrap items-center gap-2.5">
          {showStandaloneResumeLink && (
            <Link
              href="/resume"
              className="interactive-btn inline-flex items-center justify-center rounded-lg border border-blue-800 bg-gradient-to-b from-blue-700 to-[#0f294a] px-4 py-2 text-sm font-semibold text-white hover:from-blue-600 hover:to-blue-900"
            >
              View Resume
            </Link>
          )}

          {PROFILE.hasResumePdf ? (
            <a
              href={PROFILE.resumePdfPath}
              download="Sithavan_S_Resume.pdf"
              className="interactive-btn inline-flex items-center justify-center rounded-lg border border-blue-200 bg-gradient-to-b from-white to-blue-50/70 px-4 py-2 text-sm font-semibold text-[#0f294a] hover:border-blue-300 hover:to-blue-100/70"
            >
              Download Resume
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Add public/Sithavan_S_Resume.pdf and enable hasResumePdf in lib/portfolio-data.ts"
              className="inline-flex cursor-not-allowed items-center justify-center rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-500"
            >
              Download Resume (PDF Pending)
            </button>
          )}

          <PrintButton />
        </div>
      </div>

      <DepthCard className="interactive-card space-y-8 rounded-2xl border border-blue-200/80 p-6 sm:p-8">
        <div className="border-b border-blue-100 pb-5">
          <h3 className="text-2xl font-bold text-[#0f294a]">{PROFILE.name}</h3>
          <p className="mt-1 text-base font-medium text-slate-800">{PROFILE.headline}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-slate-700">
            {CONTACT_LINKS.map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="interactive-link inline-block rounded text-blue-700 hover:text-[#0f294a] hover:underline"
                >
                  {item.label}: {item.value}
                </a>
              ) : (
                <span key={item.label}>
                  {item.label}: {item.value}
                </span>
              )
            )}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wider text-[#0f294a] uppercase">Summary</h4>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{PROFILE.intro}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wider text-[#0f294a] uppercase">Experience</h4>
          <div className="mt-3 space-y-5">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-slate-900">
                    {exp.role} — {exp.organization}
                  </p>
                  <p className="text-xs font-semibold text-blue-700">
                    {exp.period} · {exp.mode}
                  </p>
                </div>
                <ul className="mt-2 space-y-1 text-sm text-slate-700">
                  {exp.responsibilities.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-700" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wider text-[#0f294a] uppercase">Skills</h4>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.area} className="text-sm">
                <span className="font-semibold text-slate-900">{group.area}: </span>
                <span className="text-slate-700">{group.items.map((item) => item.name).join(", ")}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wider text-[#0f294a] uppercase">Projects</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {PROJECTS.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="interactive-link inline-block rounded font-semibold text-blue-700 hover:text-[#0f294a] hover:underline"
                >
                  {project.title}
                </Link>{" "}
                — {project.summary}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wider text-[#0f294a] uppercase">Education &amp; Training</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {EDUCATION.map((edu) => (
              <li key={edu.title}>
                <strong className="font-semibold text-slate-900">{edu.title}</strong> ({edu.kind}) — {edu.institution},{" "}
                {edu.period}
              </li>
            ))}
          </ul>
        </div>
      </DepthCard>
    </>
  );
}

export function ContactSectionBody() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <DepthCard className="interactive-card rounded-2xl border border-blue-200/80 p-6">
        <h3 className="text-lg font-semibold text-[#0f294a]">Direct Contact Details</h3>
        <p className="mt-1 text-sm text-slate-600">{PROFILE.availability}.</p>

        <dl className="mt-6 divide-y divide-blue-100">
          {CONTACT_LINKS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <dt className="text-xs font-semibold tracking-wide text-slate-600 uppercase">{item.label}</dt>
              <dd className="text-sm font-medium text-slate-900">
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="interactive-link inline-block rounded px-1 py-0.5 text-blue-700 underline-offset-2 hover:text-[#0f294a] hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </DepthCard>

      <ContactForm />
    </div>
  );
}
