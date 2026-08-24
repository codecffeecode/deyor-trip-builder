import { generateItinerary } from "@/lib/engine/generator";
import { getDestinationById } from "@/lib/repository";
import { tripRequestSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = tripRequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      {
        error: "Validation failed",
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  const destination = await getDestinationById(parsed.data.destinationId);
  if (!destination) {
    return Response.json({ error: "Unknown destination" }, { status: 404 });
  }

  return Response.json(generateItinerary(destination, parsed.data));
}
