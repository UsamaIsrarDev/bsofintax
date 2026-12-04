"use client";

import { useState } from "react";
import { categories } from "@/lib/services";

const field = "mt-1 w-full rounded-sm border border-line bg-white px-3 py-2";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div role="status" className="rounded-sm border border-teal bg-white p-6">
        <p className="font-serif text-2xl">Thank you.</p>
        <p className="mt-2 text-muted">
          This is a demonstration form, so nothing was sent. In the live site, this would reach the
          BSO Fintax team.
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
      <label className="block text-sm font-medium">
        Name
        <input required name="name" autoComplete="name" className={field} />
      </label>
      <label className="block text-sm font-medium">
        Email
        <input required type="email" name="email" autoComplete="email" className={field} />
      </label>
      <label className="block text-sm font-medium">
        What do you need help with?
        <select name="service" className={field} defaultValue="">
          <option value="" disabled>
            Choose a service
          </option>
          {categories.map((c) => (
            <option key={c.slug}>{c.title}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        Message
        <textarea name="message" rows={5} className={field} />
      </label>
      <button className="rounded-sm bg-teal-deep px-6 py-3 font-medium text-white hover:bg-ink">
        Send enquiry
      </button>
    </form>
  );
}
