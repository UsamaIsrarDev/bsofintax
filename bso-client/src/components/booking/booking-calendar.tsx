"use client";

import { useState } from "react";
import {
  type DateKey,
  daysInMonth,
  dayStatus,
  formatLongDate,
  formatMonth,
  parseKey,
  shiftMonth,
  slotsFor,
  toKey,
  weekdayOf,
} from "@/lib/booking";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MAX_MONTH_OFFSET = 3;

const statusLabel = {
  open: "available",
  closed: "closed",
  booked: "fully booked",
  unavailable: "unavailable",
} as const;

export function BookingCalendar({
  todayKey,
  selected,
  onSelect,
}: {
  todayKey: DateKey;
  selected: DateKey | null;
  onSelect: (key: DateKey) => void;
}) {
  const [offset, setOffset] = useState(0);

  // Before the real date is known (server render), show an empty, non-interactive frame.
  if (!todayKey) {
    return <div className="h-80 rounded-sm border border-line bg-paper" aria-hidden="true" />;
  }

  const today = parseKey(todayKey);
  const { y, m } = shiftMonth(today.y, today.m, offset);
  const total = daysInMonth(y, m);
  // Monday-first grid: Sunday (0) becomes column 6.
  const lead = (weekdayOf(y, m, 1) + 6) % 7;

  return (
    <div className="rounded-sm border border-line bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setOffset(offset - 1)}
          disabled={offset === 0}
          aria-label="Previous month"
          className="rounded-sm border border-line px-3 py-1.5 text-lg leading-none hover:border-teal disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line"
        >
          ‹
        </button>
        <p aria-live="polite" className="font-serif text-xl">
          {formatMonth(y, m)}
        </p>
        <button
          type="button"
          onClick={() => setOffset(offset + 1)}
          disabled={offset >= MAX_MONTH_OFFSET}
          aria-label="Next month"
          className="rounded-sm border border-line px-3 py-1.5 text-lg leading-none hover:border-teal disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line"
        >
          ›
        </button>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-medium tracking-wider text-muted uppercase">
        {weekdays.map((w) => (
          <span key={w} className="py-1">
            {w}
          </span>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1">
        {Array.from({ length: lead }, (_, i) => (
          <span key={`gap-${i}`} aria-hidden="true" />
        ))}
        {Array.from({ length: total }, (_, i) => {
          const key = toKey(y, m, i + 1);
          const status = dayStatus(key, todayKey);
          const open = status === "open";
          const isSelected = key === selected;
          return (
            <button
              key={key}
              type="button"
              disabled={!open}
              aria-pressed={isSelected}
              aria-label={`${formatLongDate(key)}, ${statusLabel[status]}`}
              onClick={() => onSelect(key)}
              className={`aspect-square rounded-sm border text-sm transition-colors ${
                isSelected
                  ? "border-teal-deep bg-teal-deep font-medium text-white"
                  : open
                    ? "border-line bg-white hover:border-teal hover:text-teal-deep"
                    : "cursor-not-allowed border-transparent bg-paper text-muted/45 line-through"
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
        <li className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm border border-line bg-white" /> Available
        </li>
        <li className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-teal-deep" /> Selected
        </li>
        <li className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-paper" /> Closed or fully booked
        </li>
      </ul>
    </div>
  );
}

export function TimeSlots({
  date,
  selected,
  onSelect,
}: {
  date: DateKey;
  selected: string | null;
  onSelect: (time: string) => void;
}) {
  return (
    <div>
      <p className="font-medium">
        Available times on <span className="text-teal-deep">{formatLongDate(date)}</span>
      </p>
      <p className="mt-1 text-sm text-muted">All times are UK time (London).</p>
      <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
        {slotsFor(date).map((slot) => (
          <button
            key={slot.time}
            type="button"
            disabled={!slot.available}
            aria-pressed={slot.time === selected}
            onClick={() => onSelect(slot.time)}
            className={`rounded-sm border px-2 py-2 text-sm transition-colors ${
              slot.time === selected
                ? "border-teal-deep bg-teal-deep font-medium text-white"
                : slot.available
                  ? "border-line bg-white hover:border-teal hover:text-teal-deep"
                  : "cursor-not-allowed border-transparent bg-paper text-muted/45 line-through"
            }`}
          >
            {slot.time}
          </button>
        ))}
      </div>
    </div>
  );
}
