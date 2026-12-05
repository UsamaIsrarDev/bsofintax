import type { ReactNode } from "react";
import { CheckIcon } from "@/components/icons";

export const bookingField =
  "form-field mt-1 w-full rounded-sm border border-line bg-white px-3 py-2";
export const bookingPrimaryButton =
  "rounded-sm bg-teal-deep px-6 py-3 font-medium text-white hover:bg-ink disabled:cursor-not-allowed disabled:opacity-50";

/** One numbered step of a booking form. Only the active step shows its content. */
export function BookingSection({
  n,
  title,
  step,
  done,
  summary,
  onEdit,
  children,
}: {
  n: number;
  title: string;
  step: number;
  done: boolean;
  summary?: ReactNode;
  onEdit: () => void;
  children: ReactNode;
}) {
  const active = step === n;
  return (
    <section
      aria-labelledby={`booking-step-${n}`}
      className={`rounded-sm border bg-white ${active ? "border-teal" : "border-line"}`}
    >
      <div className="flex items-start gap-4 p-5 sm:p-6">
        <span
          aria-hidden="true"
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium ${
            done && !active
              ? "bg-teal-deep text-white"
              : active
                ? "border border-teal-deep text-teal-deep"
                : "border border-line text-muted"
          }`}
        >
          {done && !active ? <CheckIcon className="h-4 w-4" /> : n}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-4">
            <h2
              id={`booking-step-${n}`}
              className={`font-serif text-2xl ${active || done ? "" : "text-muted"}`}
            >
              {title}
            </h2>
            {done && !active ? (
              <button
                type="button"
                onClick={onEdit}
                className="shrink-0 text-sm font-medium text-teal-deep underline underline-offset-4 hover:text-ink"
              >
                Change
              </button>
            ) : null}
          </div>
          {!active && done && summary ? (
            <p className="mt-1 text-sm break-words text-muted">{summary}</p>
          ) : null}
          {active ? <div className="mt-5">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
