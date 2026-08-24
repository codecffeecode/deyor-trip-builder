import type { ReactNode } from "react";

export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-8">
      <h2 className="font-display text-3xl font-semibold text-ink">{title}</h2>
      <p className="mt-2 text-sm text-ink/60">{subtitle}</p>
    </div>
  );
}

export function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink/50">
      {children}
    </p>
  );
}

export function ErrorText({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-2 flex items-center gap-1.5 text-sm text-terracotta">
      <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" fill="currentColor">
        <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm-.75 3.5h1.5v5h-1.5v-5zm.75 8.25a1 1 0 110-2 1 1 0 010 2z" />
      </svg>
      {message}
    </p>
  );
}

export function OptionPill({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
        selected
          ? "border-pine bg-pine text-cream shadow-md shadow-pine/20"
          : "border-ink/15 bg-white text-ink/70 hover:border-pine/40 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

export function Counter({
  label,
  hint,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-ink/10 bg-white px-5 py-4">
      <div>
        <p className="font-medium text-ink">{label}</p>
        <p className="text-xs text-ink/50">{hint}</p>
      </div>
      <div className="flex items-center gap-3">
        <CounterButton
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          label={`Decrease ${label}`}
        >
          −
        </CounterButton>
        <span className="w-8 text-center text-lg font-semibold tabular-nums">
          {value}
        </span>
        <CounterButton
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          label={`Increase ${label}`}
        >
          +
        </CounterButton>
      </div>
    </div>
  );
}

function CounterButton({
  children,
  onClick,
  disabled,
  label,
}: {
  children: ReactNode;
  onClick: () => void;
  disabled: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-lg text-ink transition-colors hover:border-pine hover:bg-pine hover:text-cream disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-ink/15 disabled:hover:bg-transparent disabled:hover:text-ink"
    >
      {children}
    </button>
  );
}
