import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">404 · Not Found</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Page not found</h1>
      <p className="mt-3 text-base text-slate-300">
        The page you requested does not exist or may have moved.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <Link
          href="/"
          className="interactive-btn inline-flex items-center justify-center rounded-lg border border-sky-300/50 bg-gradient-to-b from-sky-400 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-sky-300 hover:to-blue-500"
        >
          Back to Home
        </Link>
        <Link
          href="/portfolio#projects"
          className="interactive-btn inline-flex items-center justify-center rounded-lg border border-sky-300/30 bg-[#12315e]/90 px-5 py-2.5 text-sm font-semibold text-white hover:border-sky-300/60"
        >
          View Projects
        </Link>
      </div>
    </div>
  );
}
