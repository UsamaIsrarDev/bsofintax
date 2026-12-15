"use client";

import { useState } from "react";

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

const num = (s: string) => {
  const v = Number.parseFloat(s.replace(/,/g, ""));
  return Number.isFinite(v) && v > 0 ? v : 0;
};

/** Quick zakat estimate (2.5% of net wealth above the nisab). */
export function ZakatQuick() {
  const [cash, setCash] = useState("12000");
  const [gold, setGold] = useState("3000");
  const [invest, setInvest] = useState("5000");
  const [debts, setDebts] = useState("1500");
  const [nisab, setNisab] = useState("5000");

  const net = Math.max(num(cash) + num(gold) + num(invest) - num(debts), 0);
  const threshold = Math.max(num(nisab), 1);
  const due = net >= threshold;
  const zakat = due ? net * 0.025 : 0;
  const meter = Math.min(net / threshold, 1) * 100;

  const field =
    "mt-1 w-full rounded-md border border-white/20 bg-white/10 px-3 py-2 text-white outline-none placeholder:text-white/40 focus:border-brass-bright";

  return (
    <div className="glass rounded-2xl p-6 md:p-8">
      <p className="font-serif text-2xl">Quick zakat estimate</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {(
          [
            ["Cash & savings (£)", cash, setCash],
            ["Gold & silver (£)", gold, setGold],
            ["Investments (£)", invest, setInvest],
            ["Debts due (£)", debts, setDebts],
          ] as const
        ).map(([label, value, set]) => (
          <label key={label} className="block text-sm">
            {label}
            <input
              inputMode="decimal"
              value={value}
              onChange={(e) => set(e.target.value)}
              className={field}
            />
          </label>
        ))}
        <label className="block text-sm sm:col-span-2">
          Nisab threshold (£), update to the current figure
          <input
            inputMode="decimal"
            value={nisab}
            onChange={(e) => setNisab(e.target.value)}
            className={field}
          />
        </label>
      </div>

      <div className="mt-6" aria-live="polite">
        <div className="flex items-end justify-between">
          <p className="text-sm text-white/70">Zakat due at 2.5%</p>
          <p className="font-serif text-4xl text-brass-bright tabular-nums">{gbp.format(zakat)}</p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-bright to-brass-bright transition-all duration-500"
            style={{ width: `${meter}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-white/60">
          {due
            ? `Your net wealth of ${gbp.format(net)} is above the nisab.`
            : `Net wealth of ${gbp.format(net)} is below the nisab, so no zakat is due on these figures.`}
        </p>
      </div>
      <p className="mt-4 text-xs text-white/50">
        Estimate only. Please confirm with your scholar and accountant.
      </p>
    </div>
  );
}
