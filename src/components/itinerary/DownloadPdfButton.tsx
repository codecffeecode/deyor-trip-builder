"use client";

import { useState } from "react";
import type { Itinerary } from "@/lib/types";

/**
 * Builds the PDF client-side from the itinerary data. @react-pdf/renderer is
 * heavy, so it's loaded on demand rather than shipped with the wizard bundle.
 */
export function DownloadPdfButton({ itinerary }: { itinerary: Itinerary }) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const download = async () => {
    setBusy(true);
    setFailed(false);
    try {
      const [{ pdf }, { ItineraryDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/pdf/ItineraryDocument"),
      ]);
      const blob = await pdf(<ItineraryDocument itinerary={itinerary} />).toBlob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `deyor-itinerary-${itinerary.destination.name
        .toLowerCase()
        .replace(/[^a-z]+/g, "-")}.pdf`;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={download}
        disabled={busy}
        className="flex items-center gap-2 rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-terracotta/25 transition-all hover:bg-terracotta/90 disabled:opacity-60"
      >
        <svg
          viewBox="0 0 20 20"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10 3v10m0 0l-4-4m4 4l4-4M3 17h14" />
        </svg>
        {busy ? "Preparing PDF…" : "Download PDF"}
      </button>
      {failed && (
        <span className="text-xs text-terracotta">PDF failed — try again</span>
      )}
    </div>
  );
}
