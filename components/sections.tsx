import Image from "next/image";
import Link from "next/link";
import { faqs, reviews, type Faq } from "@/lib/content";
import { IRON_WARNING, type Product } from "@/lib/products";
import { Reveal } from "./Reveal";
import { Eyebrow, Icon, Star } from "./ui";

// Shared page sections used across several pages

// A "*" in an answer becomes a <Star /> link to the FDA disclaimer
function FaqAnswer({ text }: { text: string }) {
  const parts = text.split("*");
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <Star />}
        </span>
      ))}
    </>
  );
}

// Native <details> keeps it keyboard-friendly with no JavaScript. Items that
// share a `name` act as one accordion: opening one closes the others.
export function FaqList({
  items = faqs,
  variant = "plain",
  name,
  openFirst = false,
}: {
  items?: Faq[];
  variant?: "plain" | "display";
  name?: string;
  openFirst?: boolean;
}) {
  const display = variant === "display";
  return (
    <div className={display ? "border-t border-ink/15" : "divide-y divide-line border-y border-line"}>
      {items.map((f, i) => (
        <details key={f.q} name={name} open={openFirst && i === 0} className={display ? "group border-b border-ink/15" : "group py-1"}>
          {display ? (
            <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-left font-display text-[1.375rem] font-normal leading-snug [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="font-sans text-gold-deep">
                +
              </span>
            </summary>
          ) : (
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-px w-4 bg-ink" />
                <span className="absolute left-1/2 top-0 h-4 w-px bg-ink transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
              </span>
            </summary>
          )}
          <div className={display ? "max-w-[62ch] pb-6 text-ink-soft" : "max-w-2xl pb-6 text-ink-soft"}>
            <p>
              <FaqAnswer text={f.a} />
            </p>
            {f.link && (
              <Link href={f.link.href} className="mt-3 inline-block font-semibold text-gold-deep underline underline-offset-4">
                {f.link.label}
              </Link>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

// Customer quotes. "grid" is the two-column card layout used on the homepage;
// "row" is the plain bordered row used on product pages.
export function Reviews({ variant = "grid", limit }: { variant?: "grid" | "row"; limit?: number }) {
  const items = limit ? reviews.slice(0, limit) : reviews;
  if (variant === "row") {
    return (
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((r, i) => (
          <Reveal key={r.name} delay={i * 80}>
            <figure className="h-full rounded-[18px] border border-ink/[0.14] p-[26px]">
              <blockquote className="text-[17px]">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-3 text-sm text-ink-soft">
                {r.name} · {r.role} · {r.product}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    );
  }
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {items.map((r, i) => (
        <Reveal key={r.name} delay={i * 80} as="article" className="rounded-3xl bg-sand/70 p-7">
          <p className="text-gold-deep" aria-label="5 out of 5 stars">★★★★★</p>
          <p className="mt-4 font-display text-xl leading-snug">&ldquo;{r.text}&rdquo;</p>
          <p className="mt-5 text-sm">
            <strong>{r.name}</strong> <span className="text-ink-soft">· {r.role} · {r.product}</span>
          </p>
        </Reveal>
      ))}
    </div>
  );
}

// FDA iron warning, shown on every iron-containing product. Text comes from lib/products.ts.
export function IronWarning() {
  return (
    <div role="note" className="flex items-start gap-4 rounded-2xl border-2 border-ember bg-white px-7 py-6">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" className="mt-0.5 shrink-0 text-ember">
        <path d="M12 3l9 16H3z" />
        <path d="M12 10v4M12 17v.5" />
      </svg>
      <p className="text-[15px] leading-relaxed">
        <strong>WARNING:</strong> {IRON_WARNING.replace(/^WARNING:\s*/, "")}
      </p>
    </div>
  );
}

// Lab-label style Supplement Facts panel. `facts` and `serving` override the
// product's own list, so the Pair can show one panel per capsule.
export function SupplementFacts({
  product,
  serving,
  facts = product.facts,
  otherIngredients = product.otherIngredients,
}: {
  product: Product;
  serving?: string;
  facts?: Product["facts"];
  otherIngredients?: string;
}) {
  const servingLine =
    serving ??
    `Serving size: ${product.handle === "daily-pair" || product.handle === "starter-kit" ? "1 AM softgel + 1 PM capsule" : "1 capsule"}`;
  return (
    <div className="border-2 border-ink bg-white px-5 py-[18px] text-sm text-ink">
      <p className="border-b-[6px] border-ink pb-1 text-[26px] font-semibold leading-tight">Supplement Facts</p>
      <p className="mt-1.5">{servingLine}</p>
      <div className="mt-2 flex justify-between border-t-[3px] border-ink pt-1.5 font-semibold">
        <span>Amount per serving</span>
        <span>% DV</span>
      </div>
      <ul>
        {facts.map((f) => (
          <li key={f.name} className="flex justify-between gap-4 border-t border-ink py-1.5">
            <span>{f.name}</span>
            <span className="text-right tabular-nums">
              {f.amount} · {f.dv}
            </span>
          </li>
        ))}
      </ul>
      <p className="border-t-[3px] border-ink pt-1.5 text-xs leading-relaxed">Other ingredients: {otherIngredients}</p>
    </div>
  );
}

export function SubscriptionTerms() {
  const items = [
    { icon: "pause", title: "Pause anytime", text: "Skip, pause or change size in one tap. No calls, no guilt trip." },
    { icon: "coin", title: "From $1.00 a day", text: "The 90-day Pair on subscription. Less than the second coffee." },
    { icon: "truck", title: "Free shipping", text: "On every subscription order, every time." },
  ];
  return (
    <ul className="grid gap-px overflow-hidden rounded-3xl bg-line sm:grid-cols-3">
      {items.map((it, i) => (
        <Reveal as="li" key={it.title} delay={i * 90} className="bg-cream p-8">
          <Icon name={it.icon} className="h-8 w-8 text-gold-deep" />
          <p className="mt-5 font-display text-2xl">{it.title}</p>
          <p className="mt-2 text-ink-soft">{it.text}</p>
        </Reveal>
      ))}
    </ul>
  );
}

export function BenefitList({ benefits }: { benefits: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5 text-[17px]">
      {benefits.map((b) => (
        <li key={b} className="flex gap-3">
          <span aria-hidden="true" className="text-gold-deep">
            —
          </span>
          <span>
            {b}
            <Star />
          </span>
        </li>
      ))}
    </ul>
  );
}

// Bottom-of-page nudge toward the Pair or the Starter Kit
export function ClosingCta({ title = "Start with the Pair. Or start with the facts." }: { title?: string }) {
  return (
    <section className="site-wrap mt-28 ">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-sand px-7 py-16 sm:px-14 sm:py-20">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-70"
          style={{ background: "radial-gradient(circle, rgba(246,212,138,0.9), transparent 65%)" }}
        />
        <div className="relative max-w-2xl">
          <Eyebrow>Two ways in</Eyebrow>
          <h2 className="font-display mt-4 text-4xl leading-tight sm:text-6xl">{title}</h2>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/products/daily-pair" className="rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-[#d4a23a]">
              Start your Daily Pair →
            </Link>
            <Link href="/products/starter-kit" className="rounded-full border border-ink/25 px-7 py-3.5 font-semibold transition hover:border-ink/60">
              Test first with the Starter Kit
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function PhotoCard({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] bg-sand ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}
