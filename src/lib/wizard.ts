import type {
  DurationBucket,
  Interest,
  TravelStyle,
  TripRequest,
  TripType,
} from "./types";

/** Wizard form state — looser than TripRequest while the user is mid-flow. */
export interface TripDraft {
  destinationId: number | null;
  tripType: TripType;
  travelStyle: TravelStyle;
  travelers: number;
  rooms: number;
  adultsPerRoom: number;
  interests: Interest[];
  durationBucket: DurationBucket;
  flexibleDates: boolean;
  departureDate: string;
  name: string;
  phone: string;
}

export const initialDraft: TripDraft = {
  destinationId: null,
  tripType: "group",
  travelStyle: "friends",
  travelers: 2,
  rooms: 1,
  adultsPerRoom: 2,
  interests: [],
  durationBucket: "5-7",
  flexibleDates: false,
  departureDate: "",
  name: "",
  phone: "",
};

export const STEP_LABELS = [
  "Trip basics",
  "Travelers & rooms",
  "Interests",
  "Duration & dates",
  "Review",
] as const;

export function todayISO(): string {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}

export function validateStep(
  step: number,
  draft: TripDraft
): Record<string, string> {
  const errors: Record<string, string> = {};

  switch (step) {
    case 0:
      if (draft.destinationId === null) {
        errors.destinationId = "Pick a destination to continue";
      }
      break;
    case 1:
      if (draft.rooms * draft.adultsPerRoom < draft.travelers) {
        errors.rooms = `${draft.rooms} room${draft.rooms > 1 ? "s" : ""} × ${
          draft.adultsPerRoom
        } per room fits ${draft.rooms * draft.adultsPerRoom}, but you have ${
          draft.travelers
        } travelers`;
      }
      break;
    case 2:
      if (draft.interests.length === 0) {
        errors.interests = "Pick at least one interest — it shapes your itinerary";
      }
      break;
    case 3:
      if (!draft.flexibleDates) {
        if (!draft.departureDate) {
          errors.departureDate = "Pick a departure date, or mark your dates flexible";
        } else if (draft.departureDate < todayISO()) {
          errors.departureDate = "Departure can't be in the past";
        }
      }
      break;
    case 4:
      if (draft.name.trim().length < 2) {
        errors.name = "Please tell us your name";
      }
      if (!/^\+?[0-9][0-9\s-]{6,14}$/.test(draft.phone.trim())) {
        errors.phone = "Please enter a valid phone number";
      }
      break;
  }

  return errors;
}

export function draftToRequest(draft: TripDraft): TripRequest {
  return {
    destinationId: draft.destinationId!,
    tripType: draft.tripType,
    travelStyle: draft.travelStyle,
    travelers: draft.travelers,
    rooms: draft.rooms,
    adultsPerRoom: draft.adultsPerRoom,
    interests: draft.interests,
    durationBucket: draft.durationBucket,
    flexibleDates: draft.flexibleDates,
    departureDate: draft.flexibleDates ? null : draft.departureDate,
    contact: { name: draft.name.trim(), phone: draft.phone.trim() },
  };
}

export const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
