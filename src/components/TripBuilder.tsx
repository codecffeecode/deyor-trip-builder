"use client";

import { useState } from "react";
import type { Destination, Itinerary } from "@/lib/types";
import {
  draftToRequest,
  initialDraft,
  STEP_LABELS,
  type TripDraft,
  validateStep,
} from "@/lib/wizard";
import { ItineraryView } from "./itinerary/ItineraryView";
import { ProgressSteps } from "./wizard/ProgressSteps";
import { Step1Basics } from "./wizard/Step1Basics";
import { Step2Travelers } from "./wizard/Step2Travelers";
import { Step3Interests } from "./wizard/Step3Interests";
import { Step4Duration } from "./wizard/Step4Duration";
import { Step5Review } from "./wizard/Step5Review";

export function TripBuilder({ destinations }: { destinations: Destination[] }) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<TripDraft>(initialDraft);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const update = (patch: Partial<TripDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
    setErrors({});
    setServerError(null);
  };

  const goToStep = (target: number) => {
    setErrors({});
    setStep(target);
  };

  const handleNext = () => {
    const stepErrors = validateStep(step, draft);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    if (step < STEP_LABELS.length - 1) {
      setStep(step + 1);
    } else {
      void submit();
    }
  };

  const submit = async () => {
    setSubmitting(true);
    setServerError(null);
    try {
      const response = await fetch("/api/itinerary", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(draftToRequest(draft)),
      });
      const payload = await response.json();
      if (!response.ok) {
        setServerError(
          payload.issues?.[0]?.message ??
            payload.error ??
            "Something went wrong — please try again."
        );
        return;
      }
      setItinerary(payload as Itinerary);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setServerError("Couldn't reach the server — please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setItinerary(null);
    setDraft(initialDraft);
    setStep(0);
    setErrors({});
  };

  if (itinerary) {
    return <ItineraryView itinerary={itinerary} onStartOver={reset} />;
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-24">
      <ProgressSteps current={step} />

      <div key={step} className="animate-step-in mt-10">
        {step === 0 && (
          <Step1Basics
            destinations={destinations}
            draft={draft}
            errors={errors}
            update={update}
          />
        )}
        {step === 1 && (
          <Step2Travelers draft={draft} errors={errors} update={update} />
        )}
        {step === 2 && (
          <Step3Interests draft={draft} errors={errors} update={update} />
        )}
        {step === 3 && (
          <Step4Duration draft={draft} errors={errors} update={update} />
        )}
        {step === 4 && (
          <Step5Review
            destinations={destinations}
            draft={draft}
            errors={errors}
            update={update}
            goToStep={goToStep}
          />
        )}
      </div>

      {serverError && (
        <p className="mt-6 rounded-xl bg-terracotta-soft px-4 py-3 text-sm text-terracotta">
          {serverError}
        </p>
      )}

      <div className="mt-12 flex items-center justify-between">
        <button
          type="button"
          onClick={() => goToStep(step - 1)}
          disabled={step === 0}
          className="rounded-full px-6 py-3 text-sm font-semibold text-ink/60 transition-colors hover:text-ink disabled:invisible"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={submitting}
          className="rounded-full bg-terracotta px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-terracotta/25 transition-all hover:bg-terracotta/90 hover:shadow-terracotta/35 disabled:opacity-60"
        >
          {step === STEP_LABELS.length - 1
            ? submitting
              ? "Building your trip…"
              : "Build my trip"
            : "Continue →"}
        </button>
      </div>
    </div>
  );
}
