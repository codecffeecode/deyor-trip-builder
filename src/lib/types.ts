export type Interest = "adventure" | "leisure" | "culture" | "attractions";
export type TripType = "group" | "custom";
export type TravelStyle = "solo" | "friends" | "couple" | "family";
export type DurationBucket = "3-5" | "5-7" | "7-9" | "10+";

export interface Activity {
  name: string;
  interest: Interest;
  description: string;
}

export interface Destination {
  id: number;
  name: string;
  tagline: string;
  pricePerNight: number;
  activities: Activity[];
}

export interface ContactInfo {
  name: string;
  phone: string;
}

export interface TripRequest {
  destinationId: number;
  tripType: TripType;
  travelStyle: TravelStyle;
  travelers: number;
  rooms: number;
  adultsPerRoom: number;
  interests: Interest[];
  durationBucket: DurationBucket;
  flexibleDates: boolean;
  departureDate: string | null;
  contact: ContactInfo;
}

export type DayKind = "arrival" | "activity" | "rest" | "departure";

export interface ItineraryDay {
  day: number;
  /** ISO date, null when dates are flexible */
  date: string | null;
  kind: DayKind;
  title: string;
  description: string;
  interest: Interest | null;
}

export interface CostBreakdown {
  nights: number;
  rooms: number;
  pricePerNight: number;
  stayTotal: number;
  activityCount: number;
  perActivityRate: number;
  travelers: number;
  activitiesTotal: number;
  grandTotal: number;
}

export interface Itinerary {
  destination: {
    id: number;
    name: string;
    tagline: string;
  };
  request: TripRequest;
  totalDays: number;
  days: ItineraryDay[];
  cost: CostBreakdown;
}
