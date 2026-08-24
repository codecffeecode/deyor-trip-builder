import type { DurationBucket } from "./types";

/**
 * Each duration bucket maps to a concrete trip length (in days) — we pick the
 * midpoint so the itinerary and cost estimate have something definite to work
 * with. Nights = days - 1.
 */
export const DURATION_TO_DAYS: Record<DurationBucket, number> = {
  "3-5": 4,
  "5-7": 6,
  "7-9": 8,
  "10+": 10,
};

/** Flat per-person, per-activity estimate used in the cost summary (INR). */
export const PER_ACTIVITY_RATE = 1500;
