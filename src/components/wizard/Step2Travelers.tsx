import type { TripDraft } from "@/lib/wizard";
import { Counter, ErrorText, SectionHeading } from "../ui";

export function Step2Travelers({
  draft,
  errors,
  update,
}: {
  draft: TripDraft;
  errors: Record<string, string>;
  update: (patch: Partial<TripDraft>) => void;
}) {
  const capacity = draft.rooms * draft.adultsPerRoom;

  return (
    <div>
      <SectionHeading
        title="Who's coming along?"
        subtitle="We'll size the stay and the cost estimate around your group."
      />

      <div className="flex flex-col gap-4">
        <Counter
          label="Travelers"
          hint="Everyone joining the trip"
          value={draft.travelers}
          min={1}
          max={20}
          onChange={(travelers) => update({ travelers })}
        />
        <Counter
          label="Rooms"
          hint="How many rooms you'd like"
          value={draft.rooms}
          min={1}
          max={10}
          onChange={(rooms) => update({ rooms })}
        />
        <Counter
          label="Adults per room"
          hint="Maximum occupancy per room"
          value={draft.adultsPerRoom}
          min={1}
          max={4}
          onChange={(adultsPerRoom) => update({ adultsPerRoom })}
        />
      </div>

      <div
        className={`mt-6 rounded-2xl px-5 py-4 text-sm ${
          capacity >= draft.travelers
            ? "bg-pine/8 text-pine-deep"
            : "bg-terracotta-soft text-terracotta"
        }`}
      >
        {draft.rooms} room{draft.rooms > 1 ? "s" : ""} × {draft.adultsPerRoom} per
        room sleeps <strong>{capacity}</strong>
        {capacity >= draft.travelers
          ? ` — comfortable for your ${draft.travelers} traveler${draft.travelers > 1 ? "s" : ""}.`
          : ` — not enough for ${draft.travelers} travelers. Add a room or bump occupancy.`}
      </div>
      <ErrorText message={errors.rooms} />
    </div>
  );
}
