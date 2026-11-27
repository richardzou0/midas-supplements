"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getProduct, perDay } from "@/lib/products";
import { Icon } from "./ui";

// A simple demo cart. In the real build this is replaced by the Shopify cart.

export type CartItem = {
  handle: string;
  size: number;
  plan: "subscribe" | "once";
  variant?: string;
  qty: number;
};

type CartCtx = {
  items: CartItem[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: Omit<CartItem, "qty">) => void;
  remove: (index: number) => void;
  replace: (index: number, item: Omit<CartItem, "qty">) => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be inside CartProvider");
  return c;
}

const priceOf = (i: CartItem) => {
  const p = getProduct(i.handle)!;
  return (i.plan === "subscribe" ? p.subscribe : p.oneTime)[i.size] * i.qty;
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("midas-cart");
      // Restoring a saved cart after the first render keeps server and browser HTML in sync
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setItems(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("midas-cart", JSON.stringify(items));
    } catch {}
  }, [items]);

  const add: CartCtx["add"] = (item) => {
    setItems((prev) => {
      const i = prev.findIndex(
        (p) => p.handle === item.handle && p.size === item.size && p.plan === item.plan && p.variant === item.variant
      );
      if (i >= 0) return prev.map((p, n) => (n === i ? { ...p, qty: p.qty + 1 } : p));
      return [...prev, { ...item, qty: 1 }];
    });
    setOpen(true);
  };

  const remove = (index: number) => setItems((prev) => prev.filter((_, n) => n !== index));
  const replace = (index: number, item: Omit<CartItem, "qty">) =>
    setItems((prev) => prev.map((p, n) => (n === index ? { ...item, qty: 1 } : p)));

  return (
    <Ctx.Provider value={{ items, open, setOpen, add, remove, replace }}>
      {children}
      <CartDrawer />
    </Ctx.Provider>
  );
}

function CartDrawer() {
  const { items, open, setOpen, remove, replace } = useCart();
  const total = items.reduce((s, i) => s + priceOf(i), 0);
  const [note, setNote] = useState(false);

  // Cross-sell: a single Sun or Iron in the cart suggests upgrading to the Pair
  const single = items.length === 1 && (items[0].handle === "sun" || items[0].handle === "iron") ? items[0] : null;
  const pair = getProduct("daily-pair")!;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  return (
    <div className={`fixed inset-0 z-[70] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        className={`absolute inset-0 bg-ink/30 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      <aside
        role="dialog"
        aria-label="Your cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-2xl">Your cart</h2>
          <button onClick={() => setOpen(false)} aria-label="Close cart" className="rounded-full p-2 hover:bg-sand">
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 && (
            <div className="py-16 text-center">
              <p className="font-display text-2xl">Nothing here yet.</p>
              <p className="mt-2 text-ink-soft">Most people start with the Daily Pair.</p>
              <Link
                href="/products/daily-pair"
                onClick={() => setOpen(false)}
                className="mt-6 inline-block font-semibold text-gold-deep underline underline-offset-4"
              >
                See the Daily Pair
              </Link>
            </div>
          )}
          <ul className="space-y-5">
            {items.map((item, n) => {
              const p = getProduct(item.handle)!;
              return (
                <li key={n} className="flex gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                    <Image src={p.image} alt="" fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-sm text-ink-soft">
                      {p.sizes ? `${item.size}-day` : "One size"}
                      {item.variant ? ` · ${item.variant}` : ""} ·{" "}
                      {item.plan === "subscribe" ? "Subscription" : "One-time"}
                      {item.qty > 1 ? ` · ×${item.qty}` : ""}
                    </p>
                    <button onClick={() => remove(n)} className="mt-1 text-sm text-ink-soft underline underline-offset-2">
                      Remove
                    </button>
                  </div>
                  <p className="font-semibold">${priceOf(item)}</p>
                </li>
              );
            })}
          </ul>

          {single && (
            <div className="mt-8 rounded-2xl bg-sand p-5">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">Make it a Pair</p>
              <p className="mt-2 font-display text-xl leading-snug">
                Add {single.handle === "sun" ? "Iron at night" : "Sun in the morning"} for $
                {(pair.subscribe[single.size] - getProduct(single.handle)!.subscribe[single.size]).toFixed(0)} more.
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                The Pair is {perDay(pair.subscribe[single.size], single.size)}/day on subscription, cheaper than buying both separately.
              </p>
              <button
                onClick={() => replace(0, { handle: "daily-pair", size: single.size, plan: single.plan, variant: single.handle === "iron" ? single.variant : "18 mg" })}
                className="mt-4 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream hover:bg-[#3a312b]"
              >
                Upgrade to the Daily Pair
              </button>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line px-6 py-6">
            <div className="flex justify-between text-lg">
              <span>Subtotal</span>
              <span className="font-semibold">${total}</span>
            </div>
            <p className="mt-1 text-sm text-ink-soft">Free shipping on subscriptions. Pause anytime.</p>
            <button
              className="mt-5 w-full rounded-full bg-gold py-4 font-semibold text-ink transition hover:bg-[#d4a23a]"
              onClick={() => setNote(true)}
            >
              Checkout
            </button>
            <p className={`mt-3 text-center text-xs ${note ? "font-semibold text-ink" : "text-ink-soft"}`} role="status">
              {note ? "This is a demo store. In the live build, checkout hands off to Shopify." : "Secure checkout on Shopify."}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
