import Link from "next/link";
import type { ReactNode } from "react";
import { DepthLinkCard } from "@/components/DepthCard";
import { getAdjacentRoutes } from "@/lib/portfolio-data";

interface PageShellProps {
  currentPath: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  showBackHome?: boolean;
  children: ReactNode;
}

export default function PageShell({
  currentPath,
  eyebrow,
  title,
  subtitle,
  showBackHome = true,
  children,
}: PageShellProps) {
  const { prev, next } = getAdjacentRoutes(currentPath);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      {showBackHome && (
        <div className="mb-6">
          <Link
            href="/"
            className="interactive-link inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-sm font-medium text-sky-700 hover:text-sky-800 active:text-sky-900"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </Link>
        </div>
      )}

      <div className="border-b border-sky-200/80 pb-6">
        {eyebrow && (
          <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">{eyebrow}</p>
        )}
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-sky-800 sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-slate-600">{subtitle}</p>}
      </div>

      <div className="mt-8">{children}</div>

      <nav
        aria-label="Page sequence"
        className="mt-14 grid grid-cols-1 gap-3 border-t border-slate-200 pt-8 sm:grid-cols-2"
      >
        <div>
          {prev ? (
            <DepthLinkCard
              href={prev.href}
              className="interactive-card-link flex flex-col rounded-lg border border-slate-200 bg-white px-4 py-3 text-left hover:bg-sky-50/40 active:bg-sky-50"
            >
              <span className="text-xs font-medium text-slate-600">Previous Page</span>
              <span className="mt-0.5 text-sm font-semibold text-slate-900">
                ← {prev.label}
              </span>
            </DepthLinkCard>
          ) : (
            <div
              aria-disabled="true"
              className="flex flex-col rounded-lg border border-slate-200 bg-slate-100/80 px-4 py-3 text-left text-slate-500"
            >
              <span className="text-xs font-medium">Previous Page</span>
              <span className="mt-0.5 text-sm font-medium">Start of portfolio</span>
            </div>
          )}
        </div>

        <div>
          {next ? (
            <DepthLinkCard
              href={next.href}
              className="interactive-card-link flex flex-col rounded-lg border border-slate-200 bg-white px-4 py-3 text-left hover:bg-sky-50/40 active:bg-sky-50 sm:text-right"
            >
              <span className="text-xs font-medium text-slate-600">Next Page</span>
              <span className="mt-0.5 text-sm font-semibold text-slate-900">
                {next.label} →
              </span>
            </DepthLinkCard>
          ) : (
            <div
              aria-disabled="true"
              className="flex flex-col rounded-lg border border-slate-200 bg-slate-100/80 px-4 py-3 text-left text-slate-500 sm:text-right"
            >
              <span className="text-xs font-medium">Next Page</span>
              <span className="mt-0.5 text-sm font-medium">End of portfolio</span>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}
