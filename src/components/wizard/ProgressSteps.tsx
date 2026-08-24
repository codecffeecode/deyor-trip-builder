import { STEP_LABELS } from "@/lib/wizard";

export function ProgressSteps({ current }: { current: number }) {
  return (
    <ol className="flex items-center justify-between gap-2" aria-label="Progress">
      {STEP_LABELS.map((label, index) => {
        const state =
          index < current ? "done" : index === current ? "current" : "upcoming";
        return (
          <li key={label} className="flex flex-1 items-center gap-2 last:flex-none">
            <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-2.5">
              <span
                aria-current={state === "current" ? "step" : undefined}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                  state === "done"
                    ? "bg-pine text-cream"
                    : state === "current"
                      ? "bg-terracotta text-white shadow-md shadow-terracotta/30"
                      : "border border-ink/20 bg-white text-ink/40"
                }`}
              >
                {state === "done" ? (
                  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                    <path
                      d="M3.5 8.5l3 3 6-7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={`hidden text-xs font-medium sm:block ${
                  state === "current"
                    ? "text-ink"
                    : state === "done"
                      ? "text-pine"
                      : "text-ink/40"
                }`}
              >
                {label}
              </span>
            </div>
            {index < STEP_LABELS.length - 1 && (
              <span
                aria-hidden
                className={`h-px flex-1 ${index < current ? "bg-pine" : "bg-ink/15"}`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
