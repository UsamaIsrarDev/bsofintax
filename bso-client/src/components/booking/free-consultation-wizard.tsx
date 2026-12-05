"use client";

import { useState } from "react";
import { BookingCalendar, TimeSlots } from "@/components/booking/booking-calendar";
import {
  BookingSection as Section,
  bookingField as field,
  bookingPrimaryButton as primaryButton,
} from "@/components/booking/booking-section";
import { useToday } from "@/hooks/use-today";
import {
  type ConsultationMode,
  SLOT_MINUTES,
  bookingServices,
  consultationModes,
  formatLongDate,
} from "@/lib/booking";

type Step = 1 | 2 | 3;

/** The same services as /book-an-appointment, without the "free booking" entry itself. */
const topicServices = bookingServices.filter((s) => s.price > 0);

type Info = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  mode: ConsultationMode | "";
  serviceId: string;
};

const emptyInfo: Info = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  mode: "",
  serviceId: "",
};

export function FreeConsultationWizard() {
  const todayKey = useToday();

  const [step, setStep] = useState<Step>(1);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [info, setInfo] = useState<Info>(emptyInfo);
  const [infoDone, setInfoDone] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const service = topicServices.find((s) => s.id === info.serviceId);

  function setInfoField<K extends keyof Info>(key: K, value: Info[K]) {
    setInfo((prev) => ({ ...prev, [key]: value }));
  }

  /** Moves on to the first step that still has nothing filled in, or to the confirm step. */
  function advance(next: { date?: string | null; time?: string | null }) {
    const d = next.date === undefined ? date : next.date;
    const t = next.time === undefined ? time : next.time;
    setStep(!(d && t) ? 1 : !infoDone ? 2 : 3);
  }

  async function confirm() {
    if (!date || !time || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/free-consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, time, ...info, website: honeypot }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        reference?: string;
        error?: string;
      } | null;
      if (!res.ok || !data?.ok) {
        setError(data?.error ?? "Something went wrong. Please try again.");
        return;
      }
      setReference(data.reference ?? "");
    } catch {
      setError("We could not reach the server. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (reference !== null && date && time) {
    return (
      <div
        role="status"
        className="animate-fade-up rounded-sm border border-teal bg-white p-6 sm:p-8"
      >
        <p className="font-serif text-3xl">Your free consultation is booked.</p>
        <p className="mt-3 text-muted">
          Thank you, {info.firstName}. Our team has received your request and will email you at{" "}
          {info.email} to confirm the meeting details.
        </p>
        <dl className="mt-6 grid gap-x-8 gap-y-3 border-t border-line pt-6 text-sm sm:grid-cols-[auto_1fr]">
          {reference ? (
            <>
              <dt className="text-muted">Reference</dt>
              <dd>{reference}</dd>
            </>
          ) : null}
          <dt className="text-muted">Service</dt>
          <dd>
            Free {SLOT_MINUTES}-minute consultation{service ? `: ${service.label}` : ""}
          </dd>
          <dt className="text-muted">When</dt>
          <dd>
            {formatLongDate(date)} at {time} (UK time)
          </dd>
          <dt className="text-muted">Name</dt>
          <dd>
            {info.firstName} {info.lastName}
          </dd>
          <dt className="text-muted">Contact</dt>
          <dd className="break-words">
            {info.email}, {info.phone}
          </dd>
          <dt className="text-muted">Mode</dt>
          <dd>{info.mode}</dd>
          <dt className="text-muted">Total</dt>
          <dd>Free</dd>
        </dl>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 1. Date & time */}
      <Section
        n={1}
        title="Date & Time"
        step={step}
        done={!!(date && time)}
        summary={date && time ? `${formatLongDate(date)} at ${time} (UK time)` : undefined}
        onEdit={() => setStep(1)}
      >
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr]">
          <BookingCalendar
            todayKey={todayKey}
            selected={date}
            onSelect={(key) => {
              setDate(key);
              setTime(null);
            }}
          />
          {date ? (
            <TimeSlots
              date={date}
              selected={time}
              onSelect={(t) => {
                setTime(t);
                advance({ time: t });
              }}
            />
          ) : (
            <p className="rounded-sm border border-dashed border-line p-5 text-sm text-muted">
              Choose an available day to see the times.
            </p>
          )}
        </div>
      </Section>

      {/* 2. Your information */}
      <Section
        n={2}
        title="Your Information"
        step={step}
        done={infoDone}
        summary={`${info.firstName} ${info.lastName}, ${info.email}, ${info.mode}${service ? `, ${service.label}` : ""}`}
        onEdit={() => setStep(2)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setInfoDone(true);
            setStep(!(date && time) ? 1 : 3);
          }}
          className="space-y-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              First Name
              <input
                required
                maxLength={80}
                autoComplete="given-name"
                value={info.firstName}
                onChange={(e) => setInfoField("firstName", e.target.value)}
                className={field}
              />
            </label>
            <label className="block text-sm font-medium">
              Last Name
              <input
                required
                maxLength={80}
                autoComplete="family-name"
                value={info.lastName}
                onChange={(e) => setInfoField("lastName", e.target.value)}
                className={field}
              />
            </label>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Email
              <input
                required
                type="email"
                maxLength={160}
                autoComplete="email"
                value={info.email}
                onChange={(e) => setInfoField("email", e.target.value)}
                className={field}
              />
            </label>
            <label className="block text-sm font-medium">
              Phone
              <input
                required
                type="tel"
                autoComplete="tel"
                placeholder="Enter phone"
                minLength={7}
                maxLength={20}
                pattern="[+0-9\s\(\)\-]{7,20}"
                title="Enter a phone number, for example +44 7700 900123"
                value={info.phone}
                onChange={(e) => setInfoField("phone", e.target.value)}
                className={field}
              />
            </label>
          </div>
          <fieldset>
            <legend className="text-sm font-medium">Preferred mode for consultation</legend>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {consultationModes.map((mode, i) => (
                <label
                  key={mode}
                  className={`flex cursor-pointer items-center gap-2 rounded-sm border px-3 py-2 text-sm ${
                    info.mode === mode ? "border-teal-deep bg-tint" : "border-line bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="mode"
                    value={mode}
                    required={i === 0}
                    checked={info.mode === mode}
                    onChange={() => setInfoField("mode", mode)}
                    className="accent-(--teal)"
                  />
                  {mode}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block text-sm font-medium">
            Service you would like to discuss
            <select
              required
              value={info.serviceId}
              onChange={(e) => setInfoField("serviceId", e.target.value)}
              className={field}
            >
              <option value="" disabled>
                Select a service
              </option>
              {topicServices.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          {/* Honeypot: hidden from people, filled in by simple bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Website
              <input
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </label>
          </div>
          <button className={primaryButton}>Continue</button>
        </form>
      </Section>

      {/* 3. Confirm */}
      <Section n={3} title="Confirm Booking" step={step} done={false} onEdit={() => setStep(3)}>
        {date && time && infoDone ? (
          <div>
            <h3 className="font-serif text-xl">Summary</h3>
            <div className="mt-3 divide-y divide-line border-y border-line text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <div>
                  <p className="text-xs font-medium tracking-widest text-teal uppercase">
                    Services
                  </p>
                  <p className="mt-1">
                    Free {SLOT_MINUTES}-minute consultation{service ? `: ${service.label}` : ""} x 1
                    person
                  </p>
                  <p className="mt-1 text-muted">
                    {formatLongDate(date)} at {time} (UK time) &middot; {info.mode}
                  </p>
                </div>
                <p className="shrink-0">Free</p>
              </div>
              <div className="flex justify-between py-3 text-base font-medium">
                <span>Total Amount:</span>
                <span>Free</span>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted">No payment is needed for this booking.</p>
            <button
              type="button"
              onClick={confirm}
              disabled={submitting}
              className={`${primaryButton} mt-5`}
            >
              {submitting ? "Booking..." : "Confirm booking"}
            </button>
            {error ? (
              <p role="alert" className="mt-3 text-sm text-red-700">
                {error}
              </p>
            ) : null}
          </div>
        ) : (
          <p className="text-sm text-muted">Complete the steps above to see your summary.</p>
        )}
      </Section>
    </div>
  );
}
