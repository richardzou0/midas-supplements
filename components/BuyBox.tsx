"use client";

import { useState } from "react";
import { perDay, type Product } from "@/lib/products";
import { useCart } from "./cart";

const selected = "border-2 border-ink bg-white";
const unselected = "border border-ink/20 bg-transparent hover:border-ink/50";

// Size picker + subscribe/one-time choice. 60-day and Subscribe are preselected.
export function BuyBox({ product }: { product: Product }) {
  const { add } = useCart();
  const sizes = product.sizes ?? [1];
  const [size, setSize] = useState<number>(product.sizes ? 60 : 1);
  const [plan, setPlan] = useState<"subscribe" | "once">("subscribe");
  const [variant, setVariant] = useState(product.variants?.options[0]);

  const sub = product.subscribe[size];
  const once = product.oneTime[size];
  const saving = Math.round((1 - sub / once) * 100);
  const subscribing = Boolean(product.sizes) && plan === "subscribe";
  const shortName = product.handle === "daily-pair" ? "Pair" : product.name;

  return (
    <div className="flex flex-col gap-7">
      {product.sizes && (
        <fieldset className="flex flex-col gap-2.5">
          <legend className="mb-2.5 text-sm font-semibold">Size</legend>
          {sizes.map((s) => {
            const price = (plan === "subscribe" ? product.subscribe : product.oneTime)[s];
            const on = size === s;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                onClick={() => setSize(s)}
                className={`flex min-h-14 items-center justify-between rounded-[14px] px-5 text-left transition ${on ? selected : unselected}`}
              >
                <span className={on ? "font-semibold" : "font-medium"}>{s}-day</span>
                <span className="text-sm text-ink-soft">
                  {perDay(price, s)}/day{s === 90 && " · best value"}
                </span>
              </button>
            );
          })}
        </fieldset>
      )}

      {product.variants && (
        <fieldset>
          <legend className="mb-2.5 text-sm font-semibold">{product.variants.label}</legend>
          <div className="flex flex-wrap gap-2.5">
            {product.variants.options.map((o) => (
              <button
                key={o}
                type="button"
                aria-pressed={variant === o}
                onClick={() => setVariant(o)}
                className={`min-h-12 rounded-[14px] px-5 transition ${variant === o ? `${selected} font-semibold` : `${unselected} font-medium`}`}
              >
                {o}
              </button>
            ))}
          </div>
          {product.variants.note && <p className="mt-2 text-sm text-ink-soft">{product.variants.note}</p>}
        </fieldset>
      )}

      <div className="flex flex-col gap-2.5" role="group" aria-label="Purchase type">
        {product.sizes ? (
          <>
            <PlanButton
              on={plan === "subscribe"}
              onClick={() => setPlan("subscribe")}
              title={`Subscribe & save ${saving}% · $${sub}`}
              detail={`Ships every ${size} days · pause, skip or resize anytime · free shipping`}
            />
            <PlanButton on={plan === "once"} onClick={() => setPlan("once")} title={`One-time purchase · $${once}`} detail="No subscription" />
          </>
        ) : (
          <PlanButton on onClick={() => setPlan("once")} title={`One-time purchase · $${once}`} detail="Test + 60 days of the Pair. Continue on subscription after, if you want." />
        )}
      </div>

      <button
        type="button"
        onClick={() => add({ handle: product.handle, size, plan: subscribing ? "subscribe" : "once", variant })}
        className="min-h-[58px] rounded-full bg-gold text-[17px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-[#d4a23a]"
      >
        {subscribing ? `Subscribe — ${size}-day ${shortName}` : "Add to cart — one-time"}
      </button>
    </div>
  );
}

// Selected plans expand to show their details; unselected ones collapse to a single line
function PlanButton({ on, onClick, title, detail }: { on: boolean; onClick: () => void; title: string; detail: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`flex flex-col items-start gap-1 rounded-[14px] text-left transition ${on ? `${selected} px-5 py-[18px]` : `${unselected} min-h-[52px] justify-center px-5`}`}
    >
      <span className={on ? "font-semibold" : ""}>{title}</span>
      {on && <span className="text-sm text-ink-soft">{detail}</span>}
    </button>
  );
}
