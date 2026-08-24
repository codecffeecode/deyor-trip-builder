import { TripBuilder } from "@/components/TripBuilder";
import { getDestinations } from "@/lib/repository";

export default async function Home() {
  const destinations = await getDestinations();

  return (
    <main className="flex-1">
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-8">
        <p className="font-display text-2xl font-bold tracking-tight text-pine">
          deyor<span className="text-terracotta">.</span>
        </p>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink/40">
          Build my trip
        </p>
      </header>

      <div className="mx-auto w-full max-w-3xl px-5 pb-12">
        <h1 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          Trips built around <em className="text-terracotta not-italic underline decoration-terracotta/30 decoration-4 underline-offset-4">how you travel</em>
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/60">
          Five quick questions. One day-by-day itinerary, priced and ready to
          download — crafted from what you actually want to do.
        </p>
      </div>

      <TripBuilder destinations={destinations} />
    </main>
  );
}
