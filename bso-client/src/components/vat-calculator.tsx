"use client";

import { useState } from "react";

const rates = [
  { label: "Standard (20%)", value: 0.2 },
  { label: "Reduced (5%)", value: 0.05 },
  { label: "Zero (0%)", value: 0 },
];

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

export function VatCalculator() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState(0.2);
  const [mode, setMode] = useState<"net" | "gross">("net");

  const value = Number.parseFloat(amount);
  const valid = Number.isFinite(value) && value >= 0;
  const net = !valid ? 0 : mode === "net" ? value : value / (1 + rate);
  const gross = !valid ? 0 : mode === "net" ? value * (1 + rate) : value;
  const vat = gross - net;

  const field = "form-field mt-1 w-full rounded-sm border border-line bg-white px-3 py-2";

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-5">
        <label className="block text-sm font-medium">
          Amount (£)
          <input
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={field}
          />
        </label>
        <label className="block text-sm font-medium">
          VAT rate
          <select value={rate} onChange={(e) => setRate(Number(e.target.value))} className={field}>
            {rates.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="text-sm">
          <legend className="font-medium">The amount entered is</legend>
          <div className="mt-2 flex gap-6">
            <label className="flex items-center gap-2">
              <input type="radio" checked={mode === "net"} onChange={() => setMode("net")} />
              Excluding VAT
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" checked={mode === "gross"} onChange={() => setMode("gross")} />
              Including VAT
            </label>
          </div>
        </fieldset>
      </div>
      <dl aria-live="polite" className="result-panel rounded-sm bg-ink p-6 text-white">
        {[
          ["Net", net],
          ["VAT", vat],
        ].map(([label, n]) => (
          <div key={label as string} className="flex justify-between border-b border-white/15 py-3">
            <dt className="text-white/70">{label as string}</dt>
            <dd key={valid ? String(n) : "none"} className="num-pop">
              {valid ? gbp.format(n as number) : "-"}
            </dd>
          </div>
        ))}
        <div className="flex justify-between pt-4 font-serif text-2xl">
          <dt>Gross</dt>
          <dd key={valid ? String(gross) : "none"} className="num-pop">
            {valid ? gbp.format(gross) : "-"}
          </dd>
        </div>
        {!valid && <p className="mt-3 text-sm text-brass">Enter a valid amount.</p>}
      </dl>
    </div>
  );
}
