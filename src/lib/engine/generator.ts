import { DURATION_TO_DAYS } from "../constants";
import type {
  Activity,
  Destination,
  Interest,
  Itinerary,
  ItineraryDay,
  TripRequest,
} from "../types";
import { calculateCost } from "./cost";

/**
 * How many non-interest-matched "highlight" activities we'll use as filler on
 * long trips before falling back to rest days. Keeps the itinerary aligned
 * with the traveler's interests without padding it with free days only.
 */
const FILLER_ACTIVITY_CAP = 2;

const REST_DAY_THEMES = [
  {
    title: "Leisure day at your stay",
    description:
      "A slow morning, pool time and a long lunch — space to recharge between experiences.",
  },
  {
    title: "Free day — explore at your own pace",
    description:
      "No fixed plan. Wander the local markets and cafés, or revisit a favourite spot.",
  },
  {
    title: "Slow travel day",
    description:
      "Sleep in, journal over coffee, and let the destination come to you for a day.",
  },
];

/**
 * Interleaves interest-matched activities round-robin across the traveler's
 * selected interests (in the order they picked them), so a "culture +
 * adventure" trip alternates rather than front-loading one interest.
 */
function interleaveByInterest(
  activities: Activity[],
  interests: Interest[]
): Activity[] {
  const buckets = interests.map((interest) =>
    activities.filter((a) => a.interest === interest)
  );
  const result: Activity[] = [];
  let added = true;
  while (added) {
    added = false;
    for (const bucket of buckets) {
      const next = bucket.shift();
      if (next) {
        result.push(next);
        added = true;
      }
    }
  }
  return result;
}

/**
 * Single greedy pass that breaks up back-to-back adventure days when a swap
 * with a later, calmer activity is possible.
 */
function paceActivities(activities: Activity[]): Activity[] {
  const result = [...activities];
  for (let i = 1; i < result.length; i++) {
    if (
      result[i].interest === "adventure" &&
      result[i - 1].interest === "adventure"
    ) {
      const swapIndex = result.findIndex(
        (a, j) => j > i && a.interest !== "adventure"
      );
      if (swapIndex !== -1) {
        [result[i], result[swapIndex]] = [result[swapIndex], result[i]];
      }
    }
  }
  return result;
}

type Slot =
  | { kind: "activity"; activity: Activity }
  | { kind: "rest"; themeIndex: number };

/**
 * Fills the middle days of the trip: interest-matched activities first, then
 * a couple of non-matched highlights, then evenly-spaced rest days. No
 * activity is ever repeated.
 */
function buildSlots(destination: Destination, request: TripRequest, slotCount: number): Slot[] {
  const matched = interleaveByInterest(
    destination.activities.filter((a) => request.interests.includes(a.interest)),
    request.interests
  );
  const unmatched = destination.activities.filter(
    (a) => !request.interests.includes(a.interest)
  );

  const picked: Activity[] = matched.slice(0, slotCount);
  const remaining = slotCount - picked.length;
  const fillerCount = Math.min(remaining, unmatched.length, FILLER_ACTIVITY_CAP);
  picked.push(...unmatched.slice(0, fillerCount));

  const restCount = slotCount - picked.length;
  const paced = paceActivities(picked);

  // Proportional (Bresenham-style) merge: spreads rest days evenly through
  // the trip so they never stack back-to-back while activities remain.
  const slots: Slot[] = [];
  let activityIndex = 0;
  let restIndex = 0;
  for (let i = 0; i < slotCount; i++) {
    const restDue =
      Math.floor(((i + 1) * restCount) / slotCount) > restIndex ||
      activityIndex >= paced.length;
    if (restDue && restIndex < restCount) {
      slots.push({ kind: "rest", themeIndex: restIndex % REST_DAY_THEMES.length });
      restIndex++;
    } else {
      slots.push({ kind: "activity", activity: paced[activityIndex] });
      activityIndex++;
    }
  }

  return slots;
}

function dateForDay(departureDate: string | null, dayIndex: number): string | null {
  if (!departureDate) return null;
  // Do the arithmetic entirely in UTC: parsing as local midnight and then
  // calling toISOString() shifts the date back a day in timezones east of UTC.
  const date = new Date(`${departureDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + dayIndex);
  return date.toISOString().slice(0, 10);
}

export function generateItinerary(
  destination: Destination,
  request: TripRequest
): Itinerary {
  const totalDays = DURATION_TO_DAYS[request.durationBucket];
  const nights = totalDays - 1;
  const departureDate = request.flexibleDates ? null : request.departureDate;

  const middleSlots = buildSlots(destination, request, totalDays - 2);

  const days: ItineraryDay[] = [
    {
      day: 1,
      date: dateForDay(departureDate, 0),
      kind: "arrival",
      title: `Arrival in ${destination.name}`,
      description:
        "Land, transfer to your stay and check in. The evening is yours — settle in, take a first walk around and get a feel for the place.",
      interest: null,
    },
  ];

  middleSlots.forEach((slot, index) => {
    const day = index + 2;
    if (slot.kind === "activity") {
      days.push({
        day,
        date: dateForDay(departureDate, day - 1),
        kind: "activity",
        title: slot.activity.name,
        description: slot.activity.description,
        interest: slot.activity.interest,
      });
    } else {
      const theme = REST_DAY_THEMES[slot.themeIndex];
      days.push({
        day,
        date: dateForDay(departureDate, day - 1),
        kind: "rest",
        title: theme.title,
        description: theme.description,
        interest: null,
      });
    }
  });

  days.push({
    day: totalDays,
    date: dateForDay(departureDate, totalDays - 1),
    kind: "departure",
    title: "Departure day",
    description:
      "A relaxed morning and check-out, with time for last-minute souvenirs before your journey home.",
    interest: null,
  });

  const activityCount = days.filter((d) => d.kind === "activity").length;

  return {
    destination: {
      id: destination.id,
      name: destination.name,
      tagline: destination.tagline,
    },
    request,
    totalDays,
    days,
    cost: calculateCost({
      pricePerNight: destination.pricePerNight,
      nights,
      rooms: request.rooms,
      travelers: request.travelers,
      activityCount,
    }),
  };
}
