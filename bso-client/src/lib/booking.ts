/**
 * Booking data and demo availability for /book-an-appointment.
 *
 * Availability is generated deterministically (weekends closed, a few "fully booked" days, some
 * taken time slots) so the demo always looks the same. The live site would read this from the
 * firm's real calendar instead.
 */

/** Demo price for every paid service except Capital Gain Tax. The firm confirms the real fees. */
export const PLACEHOLDER_PRICE = 150;

export type BookingService = { id: string; label: string; price: number };

export const bookingServices: BookingService[] = [
  { id: "free-30", label: "30-Minute Free Booking", price: 0 },
  { id: "asset-finance", label: "Asset Finance", price: PLACEHOLDER_PRICE },
  { id: "atol-iata", label: "ATOL and IATA", price: PLACEHOLDER_PRICE },
  { id: "business-advisory", label: "Business Advisory", price: PLACEHOLDER_PRICE },
  { id: "property", label: "Buying / Selling Property", price: PLACEHOLDER_PRICE },
  { id: "cgt", label: "Capital Gain Tax", price: 150 },
  { id: "charity", label: "Charity", price: PLACEHOLDER_PRICE },
  { id: "cloud-accounting", label: "Cloud Accounting", price: PLACEHOLDER_PRICE },
  { id: "hmrc-investigation", label: "HMRC Tax Investigation", price: PLACEHOLDER_PRICE },
  { id: "inheritance-tax", label: "Inheritance Tax", price: PLACEHOLDER_PRICE },
  { id: "lending", label: "Lending", price: PLACEHOLDER_PRICE },
  { id: "payroll-cis", label: "Payroll & CIS", price: PLACEHOLDER_PRICE },
  { id: "pensions", label: "Pensions", price: PLACEHOLDER_PRICE },
  { id: "raising-capital", label: "Raising Capital", price: PLACEHOLDER_PRICE },
  { id: "risk-management", label: "Risk Management", price: PLACEHOLDER_PRICE },
  { id: "tax-planning", label: "Tax Planning", price: PLACEHOLDER_PRICE },
];

export const consultationModes = ["Zoom", "WhatsApp", "Teams", "In-House"] as const;
export type ConsultationMode = (typeof consultationModes)[number];

export function formatGBP(amount: number) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(amount);
}

/* ---------- Dates (all in UTC maths, so the visitor's timezone never shifts a day) ---------- */

/** "YYYY-MM-DD". Plain strings compare correctly with < and >. */
export type DateKey = string;

const pad = (n: number) => String(n).padStart(2, "0");

export const toKey = (y: number, m: number, d: number): DateKey => `${y}-${pad(m + 1)}-${pad(d)}`;

export function parseKey(key: DateKey) {
  const [y, m, d] = key.split("-").map(Number);
  return { y, m: m - 1, d };
}

/** 0 = Sunday ... 6 = Saturday */
export const weekdayOf = (y: number, m: number, d: number) =>
  new Date(Date.UTC(y, m, d)).getUTCDay();

export const daysInMonth = (y: number, m: number) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();

export function shiftMonth(y: number, m: number, delta: number) {
  const total = y * 12 + m + delta;
  return { y: Math.floor(total / 12), m: total % 12 };
}

export function addDays(key: DateKey, days: number): DateKey {
  const { y, m, d } = parseKey(key);
  const t = new Date(Date.UTC(y, m, d + days));
  return toKey(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate());
}

export function formatLongDate(key: DateKey) {
  const { y, m, d } = parseKey(key);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m, d)));
}

export function formatMonth(y: number, m: number) {
  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m, 1)));
}

/* ---------- Demo availability ---------- */

/** How far ahead a visitor can book. */
export const BOOKING_WINDOW_DAYS = 90;

function hash(text: string) {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return h;
}

export type DayStatus = "open" | "closed" | "booked" | "unavailable";

/**
 * `closed`      weekends (the office is shut)
 * `booked`      a weekday with no free slots left
 * `unavailable` in the past, today, beyond the booking window, or before the real date is known
 */
export function dayStatus(key: DateKey, todayKey: DateKey): DayStatus {
  if (!todayKey || key <= todayKey || key > addDays(todayKey, BOOKING_WINDOW_DAYS)) {
    return "unavailable";
  }
  const { y, m, d } = parseKey(key);
  const wd = weekdayOf(y, m, d);
  if (wd === 0 || wd === 6) return "closed";
  if (hash(key) % 5 === 0) return "booked";
  return "open";
}

export type Slot = { time: string; available: boolean };

/** Half-hour slots from 09:00 to 17:00 (office closes 17:30). */
export function slotsFor(key: DateKey): Slot[] {
  const slots: Slot[] = [];
  for (let mins = 9 * 60; mins <= 17 * 60; mins += 30) {
    const time = `${pad(Math.floor(mins / 60))}:${pad(mins % 60)}`;
    slots.push({ time, available: hash(`${key}T${time}`) % 4 !== 0 });
  }
  return slots;
}

/* ---------- Hand-off between the booking page and the checkout page ---------- */

export const BOOKING_STORAGE_KEY = "bso-booking";
export const CHECKOUT_HREF = "/book-an-appointment/checkout";

export type BookingInfo = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  mode: ConsultationMode | "";
};

export type StoredBooking = {
  serviceId: string;
  date: DateKey;
  time: string;
  info: BookingInfo;
  /** Set once the (demo) payment has gone through. */
  paidRef?: string;
};

export function saveBooking(booking: StoredBooking): boolean {
  try {
    sessionStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(booking));
    return true;
  } catch {
    return false;
  }
}

export function clearBooking() {
  try {
    sessionStorage.removeItem(BOOKING_STORAGE_KEY);
  } catch {
    // Nothing to clear if storage is blocked.
  }
}

/** The raw stored string, or null if there is none (or storage is blocked). */
export function readBookingRaw(): string | null {
  try {
    return sessionStorage.getItem(BOOKING_STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Parses and checks what was stored, so a stale or edited value can never break checkout. */
export function parseStoredBooking(raw: string | null | undefined): StoredBooking | null {
  if (!raw) return null;
  try {
    const b = JSON.parse(raw) as Partial<StoredBooking> | null;
    if (!b || typeof b !== "object" || !b.info) return null;
    const { serviceId, date, time, info, paidRef } = b;
    if (!bookingServices.some((s) => s.id === serviceId)) return null;
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
    if (typeof time !== "string" || !/^\d{2}:\d{2}$/.test(time)) return null;
    const strings = [info.firstName, info.lastName, info.email, info.phone];
    if (strings.some((v) => typeof v !== "string")) return null;
    if (!(consultationModes as readonly string[]).includes(info.mode)) return null;
    return {
      serviceId: serviceId as string,
      date,
      time,
      info,
      paidRef: typeof paidRef === "string" ? paidRef : undefined,
    };
  } catch {
    return null;
  }
}

/* ---------- Calendar file (.ics) ---------- */

/** Length of every consultation slot, in minutes. */
export const SLOT_MINUTES = 30;

/** UK wall-clock date and time to a UTC Date, allowing for British Summer Time. */
export function londonToUtc(key: DateKey, time: string): Date {
  const { y, m, d } = parseKey(key);
  const [hh, mm] = time.split(":").map(Number);
  const guess = Date.UTC(y, m, d, hh, mm);
  const zone = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    timeZoneName: "shortOffset",
  })
    .formatToParts(new Date(guess))
    .find((p) => p.type === "timeZoneName")?.value;
  // "GMT" in winter, "GMT+1" in summer.
  const offsetHours = Number(zone?.replace("GMT", "") || 0);
  return new Date(guess - offsetHours * 3_600_000);
}

const icsStamp = (t: Date) =>
  t
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
const icsText = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");

export function buildIcs(booking: StoredBooking, reference: string, now = new Date()): string {
  const service = bookingServices.find((s) => s.id === booking.serviceId);
  const start = londonToUtc(booking.date, booking.time);
  const end = new Date(start.getTime() + SLOT_MINUTES * 60_000);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//BSO Fintax//Booking demo//EN",
    "BEGIN:VEVENT",
    `UID:${reference}@bso-fintax-demo`,
    `DTSTAMP:${icsStamp(now)}`,
    `DTSTART:${icsStamp(start)}`,
    `DTEND:${icsStamp(end)}`,
    `SUMMARY:${icsText(`BSO Fintax: ${service?.label ?? "Consultation"}`)}`,
    `DESCRIPTION:${icsText(`Mode: ${booking.info.mode}\nReference: ${reference}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
