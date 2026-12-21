"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print interactive-btn inline-flex items-center justify-center rounded-lg border border-blue-200 bg-gradient-to-b from-white to-blue-50/70 px-4 py-2 text-sm font-semibold text-[#0f294a] hover:border-blue-300 hover:to-blue-100/70"
    >
      Print / Save PDF
    </button>
  );
}
