import { getDestinations } from "@/lib/repository";

export async function GET() {
  const destinations = await getDestinations();
  return Response.json(destinations);
}
