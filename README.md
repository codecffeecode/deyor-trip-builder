# Deyor — Build My Trip

A guided 5-step trip builder that turns travel preferences into a day-by-day itinerary with a cost estimate and a designed, downloadable PDF.

**Live demo:** https://deyor-trip-builder-ashish9836s-projects.vercel.app

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # run the test suite
npm run build      # production build
```

No environment variables or database needed — data is in-memory sample data.

## How it works

- **Wizard (frontend)** — 5 steps (basics → travelers & rooms → interests → duration & dates → review + contact) with per-step validation, progress indication and inline error messaging. State lives client-side; the server is stateless.
- **REST API (backend)** — `GET /api/destinations` serves the dataset; `POST /api/itinerary` validates the full trip request with a shared Zod schema and returns the generated itinerary. Invalid input gets a `400` with field-level issues.
- **Itinerary engine** (`src/lib/engine/generator.ts`) — pure, framework-free logic:
  - interest-matched activities are interleaved round-robin across the traveler's selected interests, so multi-interest trips alternate rather than front-loading one theme
  - a pacing pass avoids back-to-back adventure days when a calmer swap exists
  - when a trip is longer than the matched activities can fill, it adds at most two non-matched "highlight" activities, then evenly-spaced themed rest days (proportional merge, so rest days never stack) — no activity is ever repeated
  - day 1 is always arrival, the last day departure; dates are computed in UTC from the departure date when dates aren't flexible
- **Cost** — `(pricePerNight × nights × rooms) + (₹1,500 × activities × travelers)`, returned as a line-item breakdown.
- **PDF** — built dynamically client-side with `@react-pdf/renderer` from the itinerary data (not a print-to-PDF): branded cover page, day-by-day cards, cost table and a next-steps block. Fonts are self-hosted in `public/fonts` so rendering never depends on a third-party CDN.

## Assumptions

- Duration buckets map to concrete lengths (3–5 → 4 days, 5–7 → 6, 7–9 → 8, 10+ → 10); nights = days − 1. This is surfaced in the UI ("planned as N days").
- `pricePerNight` is per **room**; the activity estimate scales per person.
- "REST API handling the wizard state" is interpreted as a stateless API validating the complete submission — a server-side session for a 5-step form would add complexity with no user benefit, and persistence can be added later behind `src/lib/repository.ts` without touching the engine or routes.
- The contact form captures name/phone for the itinerary and PDF only; no messages are sent.

## AI tool notes

- **Tools used:** Cursor (Claude). Roughly 80–90% of the code was AI-generated, with me directing architecture, reviewing every file, and testing the output.
- **A specific bug the AI introduced, and how it was found:** the first version of the date helper in the itinerary generator parsed the departure date as *local* midnight and then formatted it with `toISOString()`:

  ```ts
  const date = new Date(`${departureDate}T00:00:00`); // local midnight (IST)
  date.setDate(date.getDate() + dayIndex);
  return date.toISOString().slice(0, 10);             // converts to UTC first!
  ```

  In any timezone east of UTC, converting local midnight to UTC rolls the clock back into the previous day — so a trip departing 30 Dec produced an itinerary starting 29 Dec. It was caught by a test that deliberately crosses a year boundary (`assigns consecutive calendar dates starting from the departure date`), which failed with `expected '2026-12-29' to be '2026-12-30'`. The fix does all arithmetic in UTC (`T00:00:00Z`, `setUTCDate`), which the same test now locks in.
- A second, smaller catch: the first rest-day distribution used index-based `splice` insertion, which could place two rest days back-to-back on long trips (4 rest days among 4 activities). Reasoning through the worked example exposed it before it shipped; it was replaced with a proportional (Bresenham-style) merge, and a test now asserts no two consecutive rest days.
- A third, found via automated review (Cursor Bugbot): the server-side past-date check compared against the *server's* local midnight, so a traveler west of UTC could pass the client check with "today" and still get a 400 from the API (which runs in UTC on Vercel). Fixed with a one-day grace window on the server while the client keeps the strict local-calendar check.

## Tests

Seven tests in `tests/itinerary.test.ts` covering:

1. interests are respected (interest-matched activities fill the slots first)
2. no activity is ever repeated, even on 10+ day trips
3. long trips get capped filler + evenly spaced rest days, never stacked
4. cost calculation is exact (stay + activity components)
5. calendar dates are consecutive across a year boundary (the timezone regression)
6. the API rejects invalid input with field-level issues (`400`)
7. the API returns a complete itinerary for a valid request

## Production considerations

Three things I'd change before real deployment:

1. **Persistence & leads** — swap the in-memory repository for Postgres (destinations, plus storing each submitted trip request as a lead for the sales team — the contact form is the whole point for a travel company). The repository seam already isolates this change.
2. **Rate limiting & abuse protection** — `POST /api/itinerary` is unauthenticated and does CPU work; add per-IP rate limiting and payload size limits at the edge.
3. **Observability & error tracking** — Sentry (or similar) on both client and API routes, structured logging of validation failures, and CI running lint + tests on every PR before deploy.
