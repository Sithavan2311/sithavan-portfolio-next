import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">404 · Not Found</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0f294a] sm:text-4xl">Page not found</h1>
      <p className="mt-3 text-base text-slate-600">
        The page you requested does not exist or may have moved.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <Link
          href="/"
          className="interactive-btn inline-flex items-center justify-center rounded-lg border border-blue-800 bg-gradient-to-b from-blue-700 to-[#0f294a] px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-600 hover:to-blue-900"
        >
          Back to Home
        </Link>
        <Link
          href="/#projects"
          className="interactive-btn inline-flex items-center justify-center rounded-lg border border-blue-200 bg-gradient-to-b from-white to-blue-50/70 px-5 py-2.5 text-sm font-semibold text-[#0f294a] hover:border-blue-300"
        >
          View Projects
        </Link>
      </div>
    </div>
  );
}
