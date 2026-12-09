"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { CheckIcon } from "@/components/icons";
import { useToday } from "@/hooks/use-today";
import {
  type StoredBooking,
  bookingServices,
  buildIcs,
  clearBooking,
  formatGBP,
  formatLongDate,
  parseStoredBooking,
  readBookingRaw,
  saveBooking,
} from "@/lib/booking";
import {
  type CardErrors,
  type CardFields,
  TEST_CARD,
  digitsOnly,
  formatCardNumber,
  formatExpiry,
  isTestCard,
  validateCard,
} from "@/lib/payment";

const field = "form-field mt-1 w-full rounded-sm border border-line bg-white px-3 py-2";
const primaryButton =
  "rounded-sm bg-teal-deep px-6 py-3 font-medium text-white hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60";

const noopSubscribe = () => () => {};

const emptyCard = (name: string): CardFields => ({
  name,
  number: "",
  expiry: "",
  cvc: "",
  postcode: "",
});

/* ------------------------------------------------------------------ */

export function CheckoutView() {
  // undefined on the server and during hydration, then the stored string (or null) on the client.
  const raw = useSyncExternalStore(noopSubscribe, readBookingRaw, () => undefined);
  const booking = useMemo(() => parseStoredBooking(raw), [raw]);

  if (raw === undefined) {
    return <div className="h-96 rounded-sm border border-line bg-white" aria-hidden="true" />;
  }

  const service = booking && bookingServices.find((s) => s.id === booking.serviceId);

  if (!booking || !service) {
    return (
      <EmptyState
        title="We could not find a booking to pay for."
        text="Choose a service and a time first, then come back here to pay."
        cta="Start a booking"
      />
    );
  }
  if (service.price === 0) {
    return (
      <EmptyState
        title="This booking is free."
        text="A free consultation needs no payment, so there is nothing to pay for here."
        cta="Back to booking"
      />
    );
  }
  if (booking.paidRef) return <PaidView booking={booking} reference={booking.paidRef} />;
  return <CheckoutForm booking={booking} />;
}

function EmptyState({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <div className="rounded-sm border border-line bg-white p-6 sm:p-8">
      <p className="font-serif text-2xl">{title}</p>
      <p className="mt-2 text-muted">{text}</p>
      <Link href="/book-an-appointment" className={`${primaryButton} mt-6 inline-block`}>
        {cta}
      </Link>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function OrderSummary({ booking }: { booking: StoredBooking }) {
  const service = bookingServices.find((s) => s.id === booking.serviceId)!;
  return (
    <aside
      aria-label="Order summary"
      className="h-fit rounded-sm border border-line bg-white p-5 sm:p-6"
    >
      <h2 className="font-serif text-2xl">Order summary</h2>
      <div className="mt-4 divide-y divide-line border-y border-line text-sm">
        <div className="py-3">
          <p className="text-xs font-medium tracking-widest text-teal uppercase">Services</p>
          <div className="mt-1 flex items-baseline justify-between gap-4">
            <p>
              {service.label} ({formatGBP(service.price)}) x 1 person
            </p>
            <p className="shrink-0">{formatGBP(service.price)}</p>
          </div>
        </div>
        <dl className="space-y-2 py-3">
          <Row
            label="When"
            value={`${formatLongDate(booking.date)} at ${booking.time} (UK time)`}
          />
          <Row label="Mode" value={booking.info.mode} />
          <Row label="Name" value={`${booking.info.firstName} ${booking.info.lastName}`} />
          <Row label="Email" value={booking.info.email} />
        </dl>
        <div className="flex justify-between py-3">
          <span className="text-muted">Subtotal:</span>
          <span>{formatGBP(service.price)}</span>
        </div>
        <div className="flex justify-between py-3 text-base font-medium">
          <span>Total Amount:</span>
          <span>{formatGBP(service.price)}</span>
        </div>
      </div>
      <Link
        href="/book-an-appointment"
        className="mt-4 inline-block text-sm font-medium text-teal-deep underline underline-offset-4 hover:text-ink"
      >
        Change booking details
      </Link>
    </aside>
  );
}

function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="grid grid-cols-[4.5rem_1fr] gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="min-w-0 break-words">{value}</dd>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function CheckoutForm({ booking }: { booking: StoredBooking }) {
  const todayKey = useToday();
  const service = bookingServices.find((s) => s.id === booking.serviceId)!;
  const defaultName = `${booking.info.firstName} ${booking.info.lastName}`.trim();

  const [card, setCard] = useState<CardFields>(emptyCard(defaultName));
  const [errors, setErrors] = useState<CardErrors>({});
  const [processing, setProcessing] = useState(false);
  const [paidRef, setPaidRef] = useState<string | null>(null);
  /** True after someone typed a card that is not the test card. */
  const [noGateway, setNoGateway] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  if (paidRef) return <PaidView booking={booking} reference={paidRef} />;

  function update<K extends keyof CardFields>(key: K, value: CardFields[K]) {
    setCard((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (noGateway) setNoGateway(false);
  }

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    if (processing) return;
    setSubmitError(null);

    // Not the test card: there is no payment gateway yet, so do not process anything. Wipe what was
    // typed so a real card number never lingers in the page, and point the visitor to the contact page.
    if (digitsOnly(card.number) && !isTestCard(card.number)) {
      setCard(emptyCard(card.name));
      setErrors({});
      setNoGateway(true);
      return;
    }

    const found = validateCard(card, todayKey);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setProcessing(true);
    try {
      // Only the booking details are sent. The card fields never leave this page.
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: booking.serviceId,
          date: booking.date,
          time: booking.time,
          ...booking.info,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        reference?: string;
        error?: string;
      } | null;
      if (!res.ok || !data?.ok || !data.reference) {
        setSubmitError(data?.error ?? "Something went wrong. Please try again.");
        return;
      }
      saveBooking({ ...booking, paidRef: data.reference });
      setCard(emptyCard(""));
      setPaidRef(data.reference);
    } catch {
      setSubmitError("We could not reach the server. Check your connection and try again.");
    } finally {
      setProcessing(false);
    }
  }

  const errorCount = Object.keys(errors).length;

  return (
    <div className="grid gap-8 md:grid-cols-[1.25fr_1fr]">
      <div className="order-last md:order-first">
        <div className="rounded-sm border border-line bg-tint p-4 text-sm">
          <p className="font-medium">Demonstration checkout</p>
          <p className="mt-1 text-muted">
            No payment gateway is connected yet, so no money is taken. Please do not enter real card
            details. Use the test card. Your booking details will be emailed to the BSO Fintax team,
            marked as a test payment.
          </p>
          <button
            type="button"
            onClick={() => {
              setCard((prev) => ({ ...prev, ...TEST_CARD }));
              setErrors({});
              setNoGateway(false);
            }}
            className="mt-2 font-medium text-teal-deep underline underline-offset-4 hover:text-ink"
          >
            Fill in the test card
          </button>
        </div>

        <form onSubmit={pay} noValidate className="mt-6 space-y-5">
          <h2 className="font-serif text-2xl">Payment details</h2>

          {noGateway ? (
            <div role="alert" className="rounded-sm border border-red-300 bg-red-50 p-4 text-sm">
              <p className="font-medium text-red-800">We cannot take card payments yet.</p>
              <p className="mt-1 text-red-800">
                There is no payment gateway connected, so we did not process that card and it has
                been cleared from this page. To book, please{" "}
                <Link href="/contact" className="font-medium underline underline-offset-4">
                  contact us through our contact page
                </Link>{" "}
                and we will arrange it with you.
              </p>
            </div>
          ) : null}

          {submitError ? (
            <p role="alert" className="text-sm text-red-700">
              {submitError}
            </p>
          ) : null}

          {errorCount > 0 ? (
            <p role="alert" className="text-sm text-red-700">
              Please check the {errorCount === 1 ? "field" : `${errorCount} fields`} marked below.
            </p>
          ) : null}

          <Field label="Name on card" error={errors.name}>
            {(p) => (
              <input
                {...p}
                autoComplete="cc-name"
                value={card.name}
                onChange={(e) => update("name", e.target.value)}
                className={field}
              />
            )}
          </Field>
          <Field label="Card number" error={errors.number}>
            {(p) => (
              <input
                {...p}
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="1234 5678 9012 3456"
                value={card.number}
                onChange={(e) => update("number", formatCardNumber(e.target.value))}
                className={field}
              />
            )}
          </Field>
          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Expiry (MM/YY)" error={errors.expiry}>
              {(p) => (
                <input
                  {...p}
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                  value={card.expiry}
                  onChange={(e) => update("expiry", formatExpiry(e.target.value))}
                  className={field}
                />
              )}
            </Field>
            <Field label="Security code" error={errors.cvc}>
              {(p) => (
                <input
                  {...p}
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="CVC"
                  maxLength={4}
                  value={card.cvc}
                  onChange={(e) => update("cvc", e.target.value.replace(/\D/g, ""))}
                  className={field}
                />
              )}
            </Field>
            <Field label="Billing postcode" error={errors.postcode}>
              {(p) => (
                <input
                  {...p}
                  autoComplete="postal-code"
                  maxLength={8}
                  value={card.postcode}
                  onChange={(e) => update("postcode", e.target.value.toUpperCase())}
                  className={field}
                />
              )}
            </Field>
          </div>

          <button disabled={processing} className={`${primaryButton} w-full sm:w-auto`}>
            {processing ? "Processing..." : `Pay ${formatGBP(service.price)}`}
          </button>
          <p className="text-xs text-muted">
            Card details are checked in your browser only and are never stored.
          </p>
        </form>
      </div>

      <div className="order-first md:order-last">
        <OrderSummary booking={booking} />
      </div>
    </div>
  );
}

/** A labelled input that wires up its error message for screen readers. */
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => ReactNode;
}) {
  const id = `card-${label
    .toLowerCase()
    .replace(/[^a-z]+/g, "-")
    .replace(/^-|-$/g, "")}`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      {children({
        id,
        "aria-invalid": !!error,
        "aria-describedby": error ? `${id}-error` : undefined,
      })}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function PaidView({ booking, reference }: { booking: StoredBooking; reference: string }) {
  const service = bookingServices.find((s) => s.id === booking.serviceId)!;

  function downloadCalendar() {
    const blob = new Blob([buildIcs(booking, reference)], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bso-fintax-${reference}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div
      role="status"
      className="animate-fade-up rounded-sm border border-teal bg-white p-6 sm:p-8"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-deep text-white">
        <CheckIcon className="h-5 w-5" />
      </span>
      <p className="mt-4 font-serif text-3xl">Payment received. You are booked in.</p>
      <p className="mt-3 text-muted">
        This was a test payment, so no money was taken. Your booking details have been emailed to
        the BSO Fintax team, who will be in touch on {booking.info.email}.
      </p>

      <dl className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
        <Row label="Reference" value={<span className="font-medium">{reference}</span>} />
        <Row label="Service" value={service.label} />
        <Row label="When" value={`${formatLongDate(booking.date)} at ${booking.time} (UK time)`} />
        <Row label="Mode" value={booking.info.mode} />
        <Row label="Paid" value={formatGBP(service.price)} />
      </dl>

      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={downloadCalendar} className={primaryButton}>
          Add to calendar
        </button>
        <Link
          href="/"
          className="rounded-sm border border-line bg-white px-6 py-3 font-medium hover:border-teal"
          onClick={clearBooking}
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
