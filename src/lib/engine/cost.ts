import { PER_ACTIVITY_RATE } from "../constants";
import type { CostBreakdown } from "../types";

interface CostInput {
  pricePerNight: number;
  nights: number;
  rooms: number;
  travelers: number;
  activityCount: number;
}

/**
 * Estimated total = (price per night × nights × rooms)
 *                 + (flat per-activity rate × activities × travelers).
 *
 * Assumption (documented in README): pricePerNight is per room, and the
 * activity estimate scales with group size.
 */
export function calculateCost(input: CostInput): CostBreakdown {
  const stayTotal = input.pricePerNight * input.nights * input.rooms;
  const activitiesTotal =
    PER_ACTIVITY_RATE * input.activityCount * input.travelers;

  return {
    nights: input.nights,
    rooms: input.rooms,
    pricePerNight: input.pricePerNight,
    stayTotal,
    activityCount: input.activityCount,
    perActivityRate: PER_ACTIVITY_RATE,
    travelers: input.travelers,
    activitiesTotal,
    grandTotal: stayTotal + activitiesTotal,
  };
}
