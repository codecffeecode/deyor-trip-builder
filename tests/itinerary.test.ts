import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/itinerary/route";
import { destinations } from "@/lib/data/destinations";
import { calculateCost } from "@/lib/engine/cost";
import { generateItinerary } from "@/lib/engine/generator";
import type { TripRequest } from "@/lib/types";

const coorg = destinations.find((d) => d.name.startsWith("Coorg"))!;
const bali = destinations.find((d) => d.name.startsWith("Bali"))!;

function makeRequest(overrides: Partial<TripRequest> = {}): TripRequest {
  return {
    destinationId: coorg.id,
    tripType: "custom",
    travelStyle: "friends",
    travelers: 4,
    rooms: 2,
    adultsPerRoom: 2,
    interests: ["adventure"],
    durationBucket: "5-7",
    flexibleDates: true,
    departureDate: null,
    contact: { name: "Test Traveler", phone: "9876543210" },
    ...overrides,
  };
}

describe("itinerary generation", () => {
  it("respects selected interests when enough matching activities exist", () => {
    // Coorg has exactly 3 adventure activities; a 6-day trip has 4 activity
    // slots, so 3 must be adventure and only 1 may be a non-matched filler.
    const itinerary = generateItinerary(coorg, makeRequest());
    const activityDays = itinerary.days.filter((d) => d.kind === "activity");

    const adventureCount = activityDays.filter(
      (d) => d.interest === "adventure"
    ).length;
    expect(adventureCount).toBe(3);
    expect(activityDays.length - adventureCount).toBeLessThanOrEqual(2);
  });

  it("never repeats an activity, even on the longest trips", () => {
    const itinerary = generateItinerary(
      coorg,
      makeRequest({ durationBucket: "10+", interests: ["adventure", "leisure"] })
    );
    const titles = itinerary.days
      .filter((d) => d.kind === "activity")
      .map((d) => d.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("fills long trips with spaced rest days instead of repeating activities", () => {
    // 10-day Coorg trip with only "culture" selected: 2 matching activities,
    // 8 middle days — the deficit must become capped filler + rest days.
    const itinerary = generateItinerary(
      coorg,
      makeRequest({ durationBucket: "10+", interests: ["culture"] })
    );
    const middleDays = itinerary.days.slice(1, -1);
    const restDays = middleDays.filter((d) => d.kind === "rest");

    expect(restDays.length).toBe(4); // 8 slots - 2 matched - 2 filler
    for (let i = 1; i < middleDays.length; i++) {
      expect(
        middleDays[i].kind === "rest" && middleDays[i - 1].kind === "rest"
      ).toBe(false);
    }
  });

  it("computes the estimated cost as stay + flat activity estimate", () => {
    const cost = calculateCost({
      pricePerNight: 4500,
      nights: 5,
      rooms: 2,
      travelers: 4,
      activityCount: 4,
    });
    expect(cost.stayTotal).toBe(4500 * 5 * 2);
    expect(cost.activitiesTotal).toBe(1500 * 4 * 4);
    expect(cost.grandTotal).toBe(45000 + 24000);
  });

  it("assigns consecutive calendar dates starting from the departure date", () => {
    const itinerary = generateItinerary(
      bali,
      makeRequest({
        destinationId: bali.id,
        flexibleDates: false,
        departureDate: "2026-12-30", // crosses a year boundary on purpose
      })
    );
    expect(itinerary.days[0].date).toBe("2026-12-30");
    expect(itinerary.days[2].date).toBe("2027-01-01");
    expect(itinerary.days.at(-1)!.date).toBe("2027-01-04");
  });
});

describe("POST /api/itinerary", () => {
  function post(body: unknown) {
    return POST(
      new Request("http://localhost/api/itinerary", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      })
    );
  }

  it("rejects invalid input with field-level issues", async () => {
    const response = await post(
      makeRequest({
        interests: [],
        flexibleDates: false,
        departureDate: "2020-01-01",
      })
    );
    expect(response.status).toBe(400);

    const payload = await response.json();
    const paths = payload.issues.map((issue: { path: string }) => issue.path);
    expect(paths).toContain("interests");
    expect(paths).toContain("departureDate");
  });

  it("returns a full itinerary for a valid request", async () => {
    const response = await post(makeRequest());
    expect(response.status).toBe(200);

    const itinerary = await response.json();
    expect(itinerary.days).toHaveLength(6);
    expect(itinerary.days[0].kind).toBe("arrival");
    expect(itinerary.days.at(-1).kind).toBe("departure");
    expect(itinerary.cost.grandTotal).toBeGreaterThan(0);
  });
});
