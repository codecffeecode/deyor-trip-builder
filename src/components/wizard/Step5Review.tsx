import { DURATION_TO_DAYS } from "@/lib/constants";
import type { Destination } from "@/lib/types";
import type { TripDraft } from "@/lib/wizard";
import { formatDate } from "@/lib/wizard";
import { ErrorText, FieldLabel, SectionHeading } from "../ui";
import { INTEREST_META } from "./Step3Interests";

function ReviewRow({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string;
  onEdit: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-ink/8 py-3.5 last:border-b-0">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-ink/45">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-medium text-ink">{value}</p>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="text-xs font-semibold text-pine underline-offset-2 hover:underline"
      >
        Edit
      </button>
    </div>
  );
}

export function Step5Review({
  destinations,
  draft,
  errors,
  update,
  goToStep,
}: {
  destinations: Destination[];
  draft: TripDraft;
  errors: Record<string, string>;
  update: (patch: Partial<TripDraft>) => void;
  goToStep: (step: number) => void;
}) {
  const destination = destinations.find((d) => d.id === draft.destinationId);

  return (
    <div>
      <SectionHeading
        title="Almost there — a quick review"
        subtitle="Check the details, tell us who to send it to, and we'll build your itinerary."
      />

      <div className="rounded-2xl border border-ink/10 bg-white px-5 py-2">
        <ReviewRow
          label="Destination"
          value={destination?.name ?? "—"}
          onEdit={() => goToStep(0)}
        />
        <ReviewRow
          label="Trip type & style"
          value={`${draft.tripType === "group" ? "Group departure" : "Custom trip"} · ${
            draft.travelStyle.charAt(0).toUpperCase() + draft.travelStyle.slice(1)
          }`}
          onEdit={() => goToStep(0)}
        />
        <ReviewRow
          label="Group"
          value={`${draft.travelers} traveler${draft.travelers > 1 ? "s" : ""} · ${draft.rooms} room${
            draft.rooms > 1 ? "s" : ""
          } · ${draft.adultsPerRoom} per room`}
          onEdit={() => goToStep(1)}
        />
        <ReviewRow
          label="Interests"
          value={draft.interests.map((i) => INTEREST_META[i].label).join(", ")}
          onEdit={() => goToStep(2)}
        />
        <ReviewRow
          label="Duration & dates"
          value={`${draft.durationBucket} days (planned as ${
            DURATION_TO_DAYS[draft.durationBucket]
          }) · ${
            draft.flexibleDates
              ? "flexible dates"
              : draft.departureDate
                ? `departing ${formatDate(draft.departureDate)}`
                : "date not set"
          }`}
          onEdit={() => goToStep(3)}
        />
      </div>

      <div className="mt-8">
        <FieldLabel>Send my itinerary to</FieldLabel>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={draft.name}
              onChange={(event) => update({ name: event.target.value })}
              aria-label="Your name"
              className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-pine"
            />
            <ErrorText message={errors.name} />
          </div>
          <div>
            <input
              type="tel"
              name="phone"
              placeholder="Phone number"
              value={draft.phone}
              onChange={(event) => update({ phone: event.target.value })}
              aria-label="Phone number"
              className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-pine"
            />
            <ErrorText message={errors.phone} />
          </div>
        </div>
      </div>
    </div>
  );
}
