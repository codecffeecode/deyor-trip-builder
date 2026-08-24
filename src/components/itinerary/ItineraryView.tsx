"use client";

import type { Itinerary, ItineraryDay } from "@/lib/types";
import { formatDate, formatINR } from "@/lib/wizard";
import { DESTINATION_GRADIENTS } from "../theme";
import { INTEREST_META } from "../wizard/Step3Interests";
import { DownloadPdfButton } from "./DownloadPdfButton";

function dayTag(day: ItineraryDay): { label: string; className: string } {
  switch (day.kind) {
    case "arrival":
      return { label: "Arrival", className: "bg-sand text-ink/70" };
    case "departure":
      return { label: "Departure", className: "bg-sand text-ink/70" };
    case "rest":
      return { label: "Rest day", className: "bg-pine/10 text-pine" };
    case "activity":
      return {
        label: day.interest ? INTEREST_META[day.interest].label : "Activity",
        className: "bg-terracotta-soft text-terracotta",
      };
  }
}

export function ItineraryView({
  itinerary,
  onStartOver,
}: {
  itinerary: Itinerary;
  onStartOver: () => void;
}) {
  const { request, cost } = itinerary;
  const firstDate = itinerary.days[0].date;
  const lastDate = itinerary.days.at(-1)?.date ?? null;

  return (
    <div className="animate-step-in mx-auto w-full max-w-3xl px-5 pb-24">
      <div
        className="overflow-hidden rounded-3xl p-8 text-white sm:p-10"
        style={{ background: DESTINATION_GRADIENTS[itinerary.destination.id] }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
          Your trip is ready
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
          {itinerary.destination.name}
        </h1>
        <p className="mt-2 text-sm text-white/85">{itinerary.destination.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium">
          {[
            `${itinerary.totalDays} days · ${cost.nights} nights`,
            `${request.travelers} traveler${request.travelers > 1 ? "s" : ""}`,
            firstDate && lastDate
              ? `${formatDate(firstDate)} → ${formatDate(lastDate)}`
              : "Flexible dates",
            request.tripType === "group" ? "Group departure" : "Custom trip",
          ].map((chip) => (
            <span key={chip} className="rounded-full bg-white/15 px-3.5 py-1.5 backdrop-blur">
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white px-6 py-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-ink/45">
            Prepared for
          </p>
          <p className="font-semibold text-ink">{request.contact.name}</p>
        </div>
        <div className="flex gap-3">
          <DownloadPdfButton itinerary={itinerary} />
          <button
            type="button"
            onClick={onStartOver}
            className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink/70 transition-colors hover:border-ink/30 hover:text-ink"
          >
            Start over
          </button>
        </div>
      </div>

      <h2 className="mt-12 font-display text-2xl font-semibold text-ink">
        Day by day
      </h2>
      <ol className="mt-6 space-y-0">
        {itinerary.days.map((day, index) => {
          const tag = dayTag(day);
          return (
            <li key={day.day} className="relative flex gap-5 pb-8">
              {index < itinerary.days.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-12 bottom-0 left-[22px] w-px bg-ink/12"
                />
              )}
              <span className="z-10 flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full bg-pine text-cream">
                <span className="text-[9px] font-medium uppercase leading-none opacity-75">
                  Day
                </span>
                <span className="text-sm font-bold leading-tight">{day.day}</span>
              </span>
              <div className="flex-1 rounded-2xl border border-ink/10 bg-white p-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${tag.className}`}
                  >
                    {tag.label}
                  </span>
                  {day.date && (
                    <span className="text-xs text-ink/50">{formatDate(day.date)}</span>
                  )}
                </div>
                <p className="mt-2.5 font-semibold text-ink">{day.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
                  {day.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      <h2 className="mt-8 font-display text-2xl font-semibold text-ink">
        Cost estimate
      </h2>
      <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-6">
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink/60">
              Stay — {cost.rooms} room{cost.rooms > 1 ? "s" : ""} ×{" "}
              {formatINR(cost.pricePerNight)} × {cost.nights} nights
            </dt>
            <dd className="font-medium text-ink">{formatINR(cost.stayTotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink/60">
              Activities — {cost.activityCount} experiences ×{" "}
              {formatINR(cost.perActivityRate)} × {cost.travelers} travelers
            </dt>
            <dd className="font-medium text-ink">{formatINR(cost.activitiesTotal)}</dd>
          </div>
          <div className="flex justify-between border-t border-ink/10 pt-4 text-base">
            <dt className="font-semibold text-ink">Estimated total</dt>
            <dd className="font-display text-xl font-bold text-pine">
              {formatINR(cost.grandTotal)}
            </dd>
          </div>
        </dl>
        <p className="mt-4 text-xs text-ink/45">
          An estimate to plan around — final pricing depends on season, room category
          and activity operators.
        </p>
      </div>
    </div>
  );
}
