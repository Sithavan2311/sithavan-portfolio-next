import { PROFILE } from "@/lib/portfolio-data";

export default function Footer() {
  return (
    <footer className="border-t border-blue-100 bg-white/90 backdrop-blur-xs">
      <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm font-semibold text-[#0f294a]">{PROFILE.name}</p>
        <p className="text-xs text-slate-600">
          {PROFILE.headline} · {PROFILE.location}
        </p>
      </div>
    </footer>
  );
}
