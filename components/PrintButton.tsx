"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print interactive-btn inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900 active:bg-sky-100"
    >
      Print Summary
    </button>
  );
}
