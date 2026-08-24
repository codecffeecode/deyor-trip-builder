import type { Interest } from "@/lib/types";
import type { TripDraft } from "@/lib/wizard";
import { ErrorText, SectionHeading } from "../ui";

export const INTEREST_META: Record<
  Interest,
  { label: string; blurb: string; icon: string }
> = {
  adventure: {
    label: "Adventure",
    blurb: "Treks, rapids, dives — the stories you'll tell for years",
    icon: "M3 20L10 6l4 7 3-4 4 11H3z",
  },
  leisure: {
    label: "Leisure",
    blurb: "Slow mornings, pools, plantation walks and long lunches",
    icon: "M12 3a7 7 0 017 7H5a7 7 0 017-7zm0 7v9m-4 1h8",
  },
  culture: {
    label: "Culture",
    blurb: "Temples, old quarters, cooking classes and local ritual",
    icon: "M4 21h16M5 10h14M6 10v8m4-8v8m4-8v8m4-8v8M12 3L4 8h16l-8-5z",
  },
  attractions: {
    label: "Attractions",
    blurb: "The signature sights — forts, falls and famous viewpoints",
    icon: "M12 3l2.5 5.5L20 9.5l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-1z",
  },
};

export function Step3Interests({
  draft,
  errors,
  update,
}: {
  draft: TripDraft;
  errors: Record<string, string>;
  update: (patch: Partial<TripDraft>) => void;
}) {
  const toggle = (interest: Interest) => {
    update({
      interests: draft.interests.includes(interest)
        ? draft.interests.filter((i) => i !== interest)
        : [...draft.interests, interest],
    });
  };

  return (
    <div>
      <SectionHeading
        title="What are you into?"
        subtitle="Pick as many as you like — your itinerary is built from these."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {(Object.keys(INTEREST_META) as Interest[]).map((interest) => {
          const meta = INTEREST_META[interest];
          const selected = draft.interests.includes(interest);
          return (
            <button
              key={interest}
              type="button"
              aria-pressed={selected}
              onClick={() => toggle(interest)}
              className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                selected
                  ? "border-pine bg-pine text-cream shadow-md shadow-pine/20"
                  : "border-ink/15 bg-white hover:border-pine/40 hover:-translate-y-0.5"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  selected ? "bg-cream/15" : "bg-sand"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`h-6 w-6 ${selected ? "text-cream" : "text-pine"}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={meta.icon} />
                </svg>
              </span>
              <span>
                <span className="block font-semibold">{meta.label}</span>
                <span
                  className={`mt-1 block text-xs leading-relaxed ${
                    selected ? "text-cream/80" : "text-ink/50"
                  }`}
                >
                  {meta.blurb}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <ErrorText message={errors.interests} />
    </div>
  );
}
