"use client";

import { useState } from "react";
import { Icon } from "./ui";

// Quote request form, styled for the dark quote band on /teams.
// In the demo it confirms on screen instead of sending.
export function TeamsForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-3xl border border-cream/40 p-10" role="status">
        <Icon name="check" className="h-10 w-10 text-dawn" />
        <p className="font-display mt-4 text-3xl">Thanks. We&apos;ll reply within one business day.</p>
        <p className="mt-2 text-cream/80">With pricing, sample options and a delivery timeline.</p>
      </div>
    );
  }

  const field =
    "min-h-[50px] w-full rounded-xl border border-cream/40 bg-cream/[0.06] px-4 text-cream outline-none transition focus:border-cream focus-visible:ring-2 focus-visible:ring-dawn";
  const label = "flex flex-col gap-2 text-sm";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[18px]"
    >
      <label className={label}>
        Name
        <input required name="name" type="text" autoComplete="name" className={field} />
      </label>
      <label className={label}>
        Work email
        <input required name="email" type="email" autoComplete="email" className={field} />
      </label>
      <label className={label}>
        Company
        <input required name="company" type="text" autoComplete="organization" className={field} />
      </label>
      <label className={label}>
        Team size
        <select name="size" className={`${field} bg-ink`} defaultValue="10–49">
          <option>10–49</option>
          <option>50–199</option>
          <option>200–999</option>
          <option>1,000+</option>
        </select>
      </label>
      <fieldset className="col-span-full flex flex-wrap gap-5 text-[0.95rem]">
        <legend className="mb-2.5 text-sm">Interested in</legend>
        {[
          { v: "Team subscriptions", on: true },
          { v: "Gift boxes", on: false },
        ].map((o) => (
          <label key={o.v} className="flex min-h-11 cursor-pointer items-center gap-2">
            <input type="checkbox" name="interest" value={o.v} defaultChecked={o.on} className="h-5 w-5 accent-gold" />
            {o.v}
          </label>
        ))}
      </fieldset>
      <label className={`${label} col-span-full`}>
        Anything else?
        <textarea name="notes" rows={4} className={`${field} py-3.5`} />
      </label>
      <button className="col-span-full min-h-[54px] justify-self-start rounded-full bg-gold px-8 font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-[#d4a23a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dawn">
        Request a quote
      </button>
    </form>
  );
}
