"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BookingCalendar, TimeSlots } from "@/components/booking/booking-calendar";
import {
  BookingSection as Section,
  bookingField as field,
  bookingPrimaryButton as primaryButton,
} from "@/components/booking/booking-section";
import { useToday } from "@/hooks/use-today";
import {
  type BookingInfo,
  CHECKOUT_HREF,
  bookingServices,
  consultationModes,
  formatGBP,
  formatLongDate,
  saveBooking,
} from "@/lib/booking";

type Step = 1 | 2 | 3 | 4;
type Info = BookingInfo;

const emptyInfo: Info = { firstName: "", lastName: "", email: "", phone: "", mode: "" };

export function BookingWizard() {
  const todayKey = useToday();
  const router = useRouter();

  const [step, setStep] = useState<Step>(1);
  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [info, setInfo] = useState<Info>(emptyInfo);
  const [infoDone, setInfoDone] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [handOffError, setHandOffError] = useState(false);

  const service = bookingServices.find((s) => s.id === serviceId);

  /** Moves on to the first step that still has nothing filled in, or to the summary. */
  function advance(next: { serviceId?: string; date?: string | null; time?: string | null }) {
    const s = next.serviceId ?? serviceId;
    const d = next.date === undefined ? date : next.date;
    const t = next.time === undefined ? time : next.time;
    setStep(!s ? 1 : !(d && t) ? 2 : !infoDone ? 3 : 4);
  }

  function setInfoField<K extends keyof Info>(key: K, value: Info[K]) {
    setInfo((prev) => ({ ...prev, [key]: value }));
  }

  function proceed() {
    if (!service || !date || !time) return;
    if (service.price === 0) {
      // A free consultation needs no payment, so it is confirmed right here.
      setConfirmed(true);
      return;
    }
    // Paid bookings carry on to the checkout page, which reads the booking from session storage.
    if (!saveBooking({ serviceId: service.id, date, time, info })) {
      setHandOffError(true);
      return;
    }
    router.push(CHECKOUT_HREF);
  }

  if (confirmed && service && date && time) {
    return (
      <div
        role="status"
        className="animate-fade-up rounded-sm border border-teal bg-white p-6 sm:p-8"
      >
        <p className="font-serif text-3xl">Booking confirmed.</p>
        <p className="mt-3 text-muted">
          This is a demonstration, so nothing was sent. On the live site, you would get a
          confirmation email with your meeting details.
        </p>
        <dl className="mt-6 grid gap-x-8 gap-y-3 border-t border-line pt-6 text-sm sm:grid-cols-[auto_1fr]">
          <dt className="text-muted">Service</dt>
          <dd>{service.label}</dd>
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
          <dd>{formatGBP(service.price)}</dd>
        </dl>
        <button
          type="button"
          onClick={() => setConfirmed(false)}
          className="mt-6 text-sm font-medium text-teal-deep underline underline-offset-4 hover:text-ink"
        >
          Back to my booking
        </button>
      </div>
    );
  }

  const free = service?.price === 0;

  return (
    <div className="space-y-4">
      {/* 1. Service */}
      <Section
        n={1}
        title="Service Selection"
        step={step}
        done={!!service}
        summary={
          service
            ? `${service.label} (${service.price === 0 ? "Free" : formatGBP(service.price)})`
            : undefined
        }
        onEdit={() => setStep(1)}
      >
        <label className="block text-sm font-medium">
          Service
          <select
            value={serviceId}
            onChange={(e) => {
              setServiceId(e.target.value);
              advance({ serviceId: e.target.value });
            }}
            className={field}
          >
            <option value="" disabled>
              Select a service
            </option>
            {bookingServices.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </Section>

      {/* 2. Date & time */}
      <Section
        n={2}
        title="Date & Time"
        step={step}
        done={!!(date && time)}
        summary={date && time ? `${formatLongDate(date)} at ${time} (UK time)` : undefined}
        onEdit={() => setStep(2)}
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

      {/* 3. Your information */}
      <Section
        n={3}
        title="Your Information"
        step={step}
        done={infoDone}
        summary={`${info.firstName} ${info.lastName}, ${info.email}, ${info.mode}`}
        onEdit={() => setStep(3)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setInfoDone(true);
            setStep(!service ? 1 : !(date && time) ? 2 : 4);
          }}
          className="space-y-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              First Name
              <input
                required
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
          <button className={primaryButton}>Continue</button>
        </form>
      </Section>

      {/* 4. Payments */}
      <Section n={4} title="Payments" step={step} done={false} onEdit={() => setStep(4)}>
        {service && date && time ? (
          <div>
            <h3 className="font-serif text-xl">Summary</h3>
            <div className="mt-3 divide-y divide-line border-y border-line text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <div>
                  <p className="text-xs font-medium tracking-widest text-teal uppercase">
                    Services
                  </p>
                  <p className="mt-1">
                    {service.label} ({formatGBP(service.price)}) x 1 person
                  </p>
                  <p className="mt-1 text-muted">
                    {formatLongDate(date)} at {time} (UK time) &middot; {info.mode}
                  </p>
                </div>
                <p className="shrink-0">{formatGBP(service.price)}</p>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-muted">Subtotal:</span>
                <span>{formatGBP(service.price)}</span>
              </div>
              <div className="flex justify-between py-3 text-base font-medium">
                <span>Total Amount:</span>
                <span>{formatGBP(service.price)}</span>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted">
              {free
                ? "No payment is needed for this booking."
                : "You will be redirected to the payment checkout."}
            </p>
            <button type="button" onClick={proceed} className={`${primaryButton} mt-5`}>
              {free ? "Confirm booking" : "Proceed to payment"}
            </button>
            {handOffError ? (
              <p role="alert" className="mt-3 text-sm text-red-700">
                We could not pass your booking to the checkout. Please allow this site to use
                browser storage and try again.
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
