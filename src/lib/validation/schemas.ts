import { z } from "zod";

export const interestSchema = z.enum([
  "adventure",
  "leisure",
  "culture",
  "attractions",
]);

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s-]{6,14}$/, "Please enter a valid phone number"),
});

export const tripRequestSchema = z
  .object({
    destinationId: z.number().int().positive(),
    tripType: z.enum(["group", "custom"]),
    travelStyle: z.enum(["solo", "friends", "couple", "family"]),
    travelers: z.number().int().min(1, "At least 1 traveler").max(20),
    rooms: z.number().int().min(1).max(10),
    adultsPerRoom: z.number().int().min(1).max(4),
    interests: z.array(interestSchema).min(1, "Pick at least one interest"),
    durationBucket: z.enum(["3-5", "5-7", "7-9", "10+"]),
    flexibleDates: z.boolean(),
    departureDate: z.string().nullable(),
    contact: contactSchema,
  })
  .superRefine((data, ctx) => {
    if (data.rooms * data.adultsPerRoom < data.travelers) {
      ctx.addIssue({
        code: "custom",
        path: ["rooms"],
        message: `${data.rooms} room(s) × ${data.adultsPerRoom} per room can't fit ${data.travelers} travelers`,
      });
    }

    if (!data.flexibleDates) {
      if (!data.departureDate) {
        ctx.addIssue({
          code: "custom",
          path: ["departureDate"],
          message: "Pick a departure date or mark dates as flexible",
        });
        return;
      }
      const date = new Date(`${data.departureDate}T00:00:00Z`);
      if (Number.isNaN(date.getTime())) {
        ctx.addIssue({
          code: "custom",
          path: ["departureDate"],
          message: "Invalid date",
        });
        return;
      }
      // One-day grace window: the server clock (UTC on most hosts) can be a
      // calendar day ahead of the traveler's timezone. The client enforces
      // the strict "not before today" check in the user's local calendar.
      const earliest = new Date();
      earliest.setUTCHours(0, 0, 0, 0);
      earliest.setUTCDate(earliest.getUTCDate() - 1);
      if (date < earliest) {
        ctx.addIssue({
          code: "custom",
          path: ["departureDate"],
          message: "Departure date can't be in the past",
        });
      }
    }
  });

export type TripRequestInput = z.infer<typeof tripRequestSchema>;
