export default function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="ambient-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Soft top-right & bottom-left atmospheric lighting */}
      <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-radial from-sky-200/45 via-blue-100/20 to-transparent blur-3xl" />
      <div className="absolute -bottom-48 -left-40 h-[36rem] w-[36rem] rounded-full bg-radial from-blue-200/35 via-slate-200/20 to-transparent blur-3xl" />
      <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-radial from-sky-100/35 to-transparent blur-3xl" />

      {/* Subtle perspective geometric planes */}
      <div className="ambient-shape ambient-plane-a absolute right-[6%] top-[10%] hidden h-64 w-64 rounded-3xl border border-blue-900/[0.06] bg-gradient-to-br from-white/70 via-sky-50/40 to-blue-100/20 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.08)] sm:block" />
      <div className="ambient-shape ambient-plane-b absolute left-[4%] top-[38%] hidden h-48 w-48 rounded-2xl border border-sky-800/[0.06] bg-gradient-to-tr from-white/60 via-blue-50/35 to-sky-100/20 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.07)] lg:block" />
      <div className="ambient-shape ambient-ring absolute bottom-[12%] right-[10%] hidden h-56 w-56 rounded-full border border-blue-900/[0.07] bg-gradient-to-b from-white/40 to-sky-50/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] md:block" />

      {/* Subtle architectural grid vignette */}
      <div className="ambient-grid absolute inset-0 opacity-[0.35]" />
    </div>
  );
}
