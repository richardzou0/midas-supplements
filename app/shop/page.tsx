import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, Icon } from "@/components/ui";
import { getProduct, perDay } from "@/lib/products";

export const metadata: Metadata = { title: "Shop", description: "Two products. That's the whole shop." };

export default function ShopPage() {
  const pair = getProduct("daily-pair")!;
  const sun = getProduct("sun")!;
  const iron = getProduct("iron")!;
  const kit = getProduct("starter-kit")!;
  const ironDoses = iron.variants?.options.join(" or ") ?? "18 mg";

  const singles = [
    { p: sun, label: "AM", tone: "text-gold-deep", text: "Vitamin D3, optionally with K2. With food." },
    { p: iron, label: "PM", tone: "text-ember", text: `Gentle iron bisglycinate, ${ironDoses}. Away from coffee and calcium.` },
  ];

  return (
    <section className="site-wrap pb-24 pt-28 lg:pb-28 lg:pt-44">
      <div className="flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[640px] flex-col gap-4">
            <Eyebrow>Shop</Eyebrow>
            <h1 className="font-display text-[clamp(44px,6vw,80px)] leading-none">Two products. That&apos;s the whole shop.</h1>
            <p className="text-[19px] text-ink-soft">Fewer choices, on purpose. Most people start with the Pair.</p>
          </div>
          <Link href="/quiz" className="font-semibold text-gold-deep underline underline-offset-4 hover:text-ink">
            Not sure? Take the 60-second quiz →
          </Link>
        </div>

        <div className="flex flex-wrap gap-6">
          {/* The Pair — the default, so it gets the biggest tile */}
          <Reveal className="min-w-0 flex-[2_1_520px]">
            <Link
              href="/products/daily-pair"
              className="group relative flex h-full flex-wrap items-center gap-8 rounded-[28px] bg-sand p-7 text-ink sm:p-10"
            >
              <span className="absolute right-6 top-6 z-10 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold tracking-[0.06em] text-cream">
                MOST CHOSEN
              </span>
              <span className="relative h-[300px] min-w-0 flex-[1_1_200px] overflow-hidden rounded-[20px] bg-cream">
                <Image
                  src={pair.image}
                  alt="The Daily Pair pack with a gold and a copper capsule in morning light"
                  fill
                  priority
                  sizes="(min-width:1024px) 25vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03]"
                />
              </span>
              <span className="flex min-w-0 flex-[1_1_260px] flex-col gap-3">
                <span className="font-display text-[44px] !font-normal leading-none">The Daily Pair</span>
                <span className="text-ink-soft">Midas Sun (AM) + Midas Iron (PM) in one pack.</span>
                <span className="text-sm text-ink-soft">30 / 60 / 90-day · from {perDay(pair.subscribe[90], 90)}/day on subscription</span>
                <span className="mt-2 inline-flex min-h-12 items-center self-start rounded-full bg-gold px-[26px] font-semibold text-ink transition group-hover:bg-[#d4a23a]">
                  Choose the Pair
                </span>
              </span>
            </Link>
          </Reveal>

          <Reveal delay={100} className="min-w-0 flex-[1_1_300px]">
            <Link
              href="/products/starter-kit"
              className="group flex h-full flex-col gap-3.5 rounded-[28px] border border-ink/15 p-7 text-ink transition hover:border-ink/40 sm:p-10"
            >
              <span className="relative h-[180px] overflow-hidden rounded-[18px] bg-sand">
                <Image src={kit.image} alt="Starter Kit test card next to the Daily Pair on linen" fill sizes="(min-width:1024px) 25vw, 100vw" className="object-cover" />
              </span>
              <span className="font-display text-[34px] !font-normal leading-[1.05]">Starter Kit</span>
              <span className="text-ink-soft">At-home iron and vitamin D test, plus your first 60 days of the Pair.</span>
              <span className="text-sm text-ink-soft">One size · ${kit.oneTime[1]}</span>
              <span className="font-semibold text-gold-deep">Choose the kit →</span>
            </Link>
          </Reveal>
        </div>

        <div className="-mt-6 flex flex-wrap gap-6">
          {singles.map(({ p, label, tone, text }, i) => (
            <Reveal key={p.handle} delay={i * 100} className="min-w-0 flex-[1_1_300px]">
              <Link
                href={`/products/${p.handle}`}
                className="group flex h-full flex-col gap-3 rounded-3xl border border-ink/15 p-8 text-ink transition hover:border-ink/40"
              >
                <span className="relative h-[140px] overflow-hidden rounded-2xl bg-sand">
                  <Image src={p.image} alt={`${p.name} pack`} fill sizes="(min-width:1024px) 25vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </span>
                <span className={`text-xs font-semibold uppercase tracking-[0.14em] ${tone}`}>{label}</span>
                <span className="font-display text-[30px] !font-normal leading-tight">{p.name}</span>
                <span className="text-ink-soft">{text}</span>
                <span className="text-sm text-ink-soft">
                  30 / 60 / 90-day · from ${p.subscribe[30]} ({perDay(p.subscribe[90], 90)}/day)
                </span>
              </Link>
            </Reveal>
          ))}

          <Reveal delay={200} className="min-w-0 flex-[1_1_300px]">
            <Link href="/teams" className="flex h-full flex-col gap-3 rounded-3xl bg-ink p-8 text-cream">
              <span className="flex h-[140px] items-center justify-center rounded-2xl bg-cream/[0.06]">
                <Icon name="gift" className="h-12 w-12 text-dawn" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-dawn">Bulk &amp; gifting</span>
              <span className="font-display text-[30px] !font-normal leading-tight">Midas for Teams</span>
              <span className="text-cream/80">The Daily Pair in bulk or as gift boxes.</span>
              <span className="text-sm text-cream/80">Request a quote →</span>
            </Link>
          </Reveal>
        </div>

        <p className="text-[13px] text-ink-soft">
          Iron-containing products: see the iron warning below.{" "}
          <a href="#fda-disclaimer" className="hover:text-ink">*These statements have not been evaluated by the FDA.</a>
        </p>
      </div>
    </section>
  );
}
