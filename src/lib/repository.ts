import { destinations } from "./data/destinations";
import type { Destination } from "./types";

/**
 * Data access layer. Backed by the in-memory sample dataset today; swapping in
 * a real database later only means reimplementing these two functions.
 */
export async function getDestinations(): Promise<Destination[]> {
  return destinations;
}

export async function getDestinationById(
  id: number
): Promise<Destination | undefined> {
  return destinations.find((d) => d.id === id);
}
