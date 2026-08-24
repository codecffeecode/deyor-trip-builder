import type { Destination, TravelStyle, TripType } from "@/lib/types";
import type { TripDraft } from "@/lib/wizard";
import { formatINR } from "@/lib/wizard";
import { DESTINATION_GRADIENTS } from "../theme";
import { ErrorText, FieldLabel, OptionPill, SectionHeading } from "../ui";

const TRIP_TYPES: { value: TripType; label: string; blurb: string }[] = [
  {
    value: "group",
    label: "Group departure",
    blurb: "Join a curated Deyor group — fixed dates, instant travel family",
  },
  {
    value: "custom",
    label: "Custom trip",
    blurb: "Private and fully yours — we build around your dates and pace",
  },
];

const TRAVEL_STYLES: { value: TravelStyle; label: string }[] = [
  { value: "solo", label: "Solo" },
  { value: "friends", label: "Friends" },
  { value: "couple", label: "Couple" },
  { value: "family", label: "Family" },
];

export function Step1Basics({
  destinations,
  draft,
  errors,
  update,
}: {
  destinations: Destination[];
  draft: TripDraft;
  errors: Record<string, string>;
  update: (patch: Partial<TripDraft>) => void;
}) {
  return (
    <div>
      <SectionHeading
        title="Where are we headed?"
        subtitle="Pick a destination and tell us how you like to travel."
      />

      <FieldLabel>Destination</FieldLabel>
      <div className="grid gap-4 sm:grid-cols-3">
        {destinations.map((destination) => {
          const selected = draft.destinationId === destination.id;
          return (
            <button
              key={destination.id}
              type="button"
              aria-pressed={selected}
              onClick={() => update({ destinationId: destination.id })}
              className={`group relative overflow-hidden rounded-2xl text-left transition-all ${
                selected
                  ? "ring-3 ring-terracotta ring-offset-2 ring-offset-cream"
                  : "hover:-translate-y-0.5 hover:shadow-lg"
              }`}
            >
              <div
                className="flex h-44 flex-col justify-end p-4"
                style={{ background: DESTINATION_GRADIENTS[destination.id] }}
              >
                <p className="font-display text-xl font-semibold text-white drop-shadow-sm">
                  {destination.name}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-white/85">
                  {destination.tagline}
                </p>
              </div>
              <div className="flex items-center justify-between bg-white px-4 py-3">
                <span className="text-sm font-semibold text-ink">
                  {formatINR(destination.pricePerNight)}
                  <span className="font-normal text-ink/50"> / night</span>
                </span>
                {selected && (
                  <span className="rounded-full bg-terracotta-soft px-2.5 py-0.5 text-xs font-semibold text-terracotta">
                    Selected
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
      <ErrorText message={errors.destinationId} />

      <div className="mt-10">
        <FieldLabel>Trip type</FieldLabel>
        <div className="grid gap-3 sm:grid-cols-2">
          {TRIP_TYPES.map((type) => {
            const selected = draft.tripType === type.value;
            return (
              <button
                key={type.value}
                type="button"
                aria-pressed={selected}
                onClick={() => update({ tripType: type.value })}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  selected
                    ? "border-pine bg-pine text-cream shadow-md shadow-pine/20"
                    : "border-ink/15 bg-white hover:border-pine/40"
                }`}
              >
                <p className="font-semibold">{type.label}</p>
                <p
                  className={`mt-1 text-xs ${selected ? "text-cream/80" : "text-ink/50"}`}
                >
                  {type.blurb}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10">
        <FieldLabel>Travel style</FieldLabel>
        <div className="flex flex-wrap gap-2.5">
          {TRAVEL_STYLES.map((style) => (
            <OptionPill
              key={style.value}
              selected={draft.travelStyle === style.value}
              onClick={() => update({ travelStyle: style.value })}
            >
              {style.label}
            </OptionPill>
          ))}
        </div>
      </div>
    </div>
  );
}
