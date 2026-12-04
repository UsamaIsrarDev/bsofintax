"use client";

import { useState } from "react";
import { categories } from "@/lib/services";

const field = "form-field mt-1 w-full rounded-sm border border-line bg-white px-3 py-2";

const timings = ["As soon as possible", "Within the next month", "Just exploring for now"];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div role="status" className="animate-fade-up rounded-sm border border-teal bg-white p-6">
        <p className="font-serif text-2xl">Thank you.</p>
        <p className="mt-2 text-muted">
          This is a demonstration form, so nothing was sent. In the live site, this would reach the
          BSO Fintax team, who would reply within one working day with a suggested first step.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Name
          <input required name="name" autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Company or trading name <span className="font-normal text-muted">(optional)</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Email
          <input required type="email" name="email" autoComplete="email" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Phone <span className="font-normal text-muted">(optional)</span>
          <input type="tel" name="phone" autoComplete="tel" className={field} />
        </label>
      </div>
      <label className="block text-sm font-medium">
        What do you need help with?
        <select name="service" className={field} defaultValue="">
          <option value="" disabled>
            Choose a service
          </option>
          {categories.map((c) => (
            <option key={c.slug}>{c.title}</option>
          ))}
          <option>Not sure yet</option>
        </select>
      </label>
      <label className="block text-sm font-medium">
        When would you like to start?
        <select name="timing" className={field} defaultValue={timings[0]}>
          {timings.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        Message
        <textarea
          name="message"
          rows={5}
          placeholder="A line or two on what you need, and any deadline you are worried about."
          className={field}
        />
      </label>
      <label className="flex items-start gap-3 text-sm text-muted">
        <input required type="checkbox" name="consent" className="mt-1" />
        <span>
          I agree to BSO Fintax contacting me about this enquiry. Please do not send sensitive
          documents through this form.
        </span>
      </label>
      <button className="rounded-sm bg-teal-deep px-6 py-3 font-medium text-white hover:bg-ink">
        Send enquiry
      </button>
    </form>
  );
}
