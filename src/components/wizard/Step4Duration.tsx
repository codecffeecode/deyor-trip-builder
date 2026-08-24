import { DURATION_TO_DAYS } from "@/lib/constants";
import type { DurationBucket } from "@/lib/types";
import type { TripDraft } from "@/lib/wizard";
import { todayISO } from "@/lib/wizard";
import { ErrorText, FieldLabel, SectionHeading } from "../ui";

const BUCKETS: { value: DurationBucket; label: string }[] = [
  { value: "3-5", label: "3–5 days" },
  { value: "5-7", label: "5–7 days" },
  { value: "7-9", label: "7–9 days" },
  { value: "10+", label: "10+ days" },
];

export function Step4Duration({
  draft,
  errors,
  update,
}: {
  draft: TripDraft;
  errors: Record<string, string>;
  update: (patch: Partial<TripDraft>) => void;
}) {
  return (
    <div>
      <SectionHeading
        title="How long, and when?"
        subtitle="We'll plan the itinerary day by day around this."
      />

      <FieldLabel>Trip length</FieldLabel>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {BUCKETS.map((bucket) => {
          const selected = draft.durationBucket === bucket.value;
          return (
            <button
              key={bucket.value}
              type="button"
              aria-pressed={selected}
              onClick={() => update({ durationBucket: bucket.value })}
              className={`rounded-2xl border p-4 text-center transition-all ${
                selected
                  ? "border-pine bg-pine text-cream shadow-md shadow-pine/20"
                  : "border-ink/15 bg-white hover:border-pine/40"
              }`}
            >
              <p className="font-semibold">{bucket.label}</p>
              <p
                className={`mt-1 text-xs ${selected ? "text-cream/75" : "text-ink/50"}`}
              >
                planned as {DURATION_TO_DAYS[bucket.value]} days
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-10">
        <FieldLabel>Departure</FieldLabel>
        <div className="rounded-2xl border border-ink/10 bg-white p-5">
          <input
            type="date"
            name="departureDate"
            value={draft.departureDate}
            min={todayISO()}
            disabled={draft.flexibleDates}
            onChange={(event) => update({ departureDate: event.target.value })}
            aria-label="Departure date"
            className="w-full rounded-xl border border-ink/15 px-4 py-3 text-ink outline-none transition-colors focus:border-pine disabled:bg-sand/50 disabled:text-ink/35"
          />
          <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm text-ink/70">
            <input
              type="checkbox"
              name="flexibleDates"
              checked={draft.flexibleDates}
              onChange={(event) => update({ flexibleDates: event.target.checked })}
              className="h-4 w-4 accent-pine"
            />
            My dates are flexible — I&apos;ll decide later
          </label>
        </div>
        <ErrorText message={errors.departureDate} />
      </div>
    </div>
  );
}
