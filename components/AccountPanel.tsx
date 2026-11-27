"use client";

import Link from "next/link";
import { useState } from "react";
import type { Size } from "@/lib/products";

const SUN_GRADIENT = "linear-gradient(110deg, #F2CF7E, #C8962E 50%, #9E711C)";
const IRON_GRADIENT = "linear-gradient(110deg, #B8774F, #8A4B2A 50%, #66351C)";

// Demo subscription manager: pause, skip or change size in one tap.
export function AccountPanel() {
  const [size, setSize] = useState<Size>(60);
  const [paused, setPaused] = useState(false);
  const [skipped, setSkipped] = useState(false);

  const fmt = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const next = new Date(2026, 11, 14);
  const following = new Date(next);
  following.setDate(following.getDate() + size);

  let status = `Active · next shipment ${fmt(next)}`;
  if (paused) status = "Paused · nothing ships until you resume";
  else if (skipped) status = `Next shipment skipped · following one ${fmt(following)}`;

  const card = "flex flex-col gap-2 rounded-[20px] p-7";
  const cardLabel = "text-sm font-semibold uppercase tracking-[0.14em]";
  const demoLink = "self-start text-[0.95rem] text-gold-deep underline underline-offset-2 hover:text-ink";

  return (
    <div className="flex flex-col gap-10">
      <section aria-labelledby="sub" className="flex flex-wrap gap-8 rounded-[28px] bg-sand p-7 sm:p-9 lg:p-11">
        <div
          className="flex h-[180px] w-40 shrink-0 items-center justify-center gap-3 rounded-[20px] bg-cream"
          style={{ backgroundImage: "radial-gradient(circle at 50% 55%, rgba(246,212,138,0.8), rgba(246,212,138,0) 65%)" }}
          aria-hidden="true"
        >
          <span className="h-[78px] w-[34px] rounded-full" style={{ background: SUN_GRADIENT }} />
          <span className="h-[78px] w-[34px] rounded-full" style={{ background: IRON_GRADIENT }} />
        </div>

        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <h2 id="sub" className="font-display text-[2.125rem] font-normal">
              The Daily Pair · {size}-day
            </h2>
            <p role="status" className="flex items-center gap-2 text-[0.95rem]">
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${paused ? "bg-ink-soft" : "bg-gold-deep"}`} />
              {status}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              className="min-h-12 rounded-full bg-ink px-[22px] font-medium text-cream transition hover:bg-[#3a312b]"
            >
              {paused ? "Resume" : "Pause"}
            </button>
            <button
              type="button"
              onClick={() => setSkipped(!skipped)}
              className="min-h-12 rounded-full border border-ink px-[22px] font-medium text-ink transition hover:bg-ink/5"
            >
              {skipped ? "Undo skip" : "Skip next"}
            </button>
          </div>

          <fieldset className="flex flex-col gap-2.5">
            <legend className="mb-2.5 text-sm font-semibold">Change size</legend>
            <div className="flex flex-wrap gap-2.5">
              {([30, 60, 90] as Size[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={size === s}
                  onClick={() => setSize(s)}
                  className={`min-h-12 rounded-xl px-5 text-ink transition ${
                    size === s ? "border-2 border-ink bg-white font-semibold" : "border border-ink/25 hover:border-ink/60"
                  }`}
                >
                  {s}-day
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-3">
        <div className={`${card} border border-ink/15`}>
          <h2 className={`${cardLabel} text-ink-soft`}>Ships to</h2>
          <p>
            1420 Larkin Street, Apt 3
            <br />
            San Francisco, CA 94109
          </p>
          <button type="button" className={demoLink}>
            Edit
          </button>
        </div>
        <div className={`${card} border border-ink/15`}>
          <h2 className={`${cardLabel} text-ink-soft`}>Payment</h2>
          <p>
            Card on file via Shopify
            <br />
            Visa ending 4242
          </p>
          <button type="button" className={demoLink}>
            Manage in Shop Pay
          </button>
        </div>
        <div className={`${card} bg-ink text-cream`}>
          <h2 className={`${cardLabel} text-dawn`}>Week 8 of 12</h2>
          <p>Time to think about a retest. Levels build slowly — this is where you check.</p>
          <Link href="/products/starter-kit" className="self-start text-[0.95rem] text-dawn underline underline-offset-2 hover:text-cream">
            Order a retest kit →
          </Link>
        </div>
      </div>
    </div>
  );
}
