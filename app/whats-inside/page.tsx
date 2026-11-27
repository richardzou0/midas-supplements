import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { IronWarning } from "@/components/sections";
import { Eyebrow, Star } from "@/components/ui";

export const metadata: Metadata = {
  title: "What's inside",
  description: "Two capsules, three ingredients. Every form, every dose, and why it's there.",
};

const SUN_GRADIENT = "linear-gradient(110deg, #F2CF7E, #C8962E 50%, #9E711C)";
const IRON_GRADIENT = "linear-gradient(110deg, #B8774F, #8A4B2A 50%, #66351C)";

type Row = { label: string; value: ReactNode };

const capsules: {
  id: string;
  name: string;
  eyebrow: string;
  tagline: ReactNode;
  gradient: string;
  tone: "gold" | "ember";
  rows: Row[];
}[] = [
  {
    id: "sun",
    name: "Midas Sun",
    eyebrow: "AM capsule",
    tagline: "For the daylight your calendar doesn't allow.",
    gradient: SUN_GRADIENT,
    tone: "gold",
    rows: [
      { label: "Vitamin D3", value: "Cholecalciferol · 50 mcg (2,000 IU). D3 is the form your skin makes from sunlight." },
      { label: "Vitamin K2", value: "Menaquinone-7 (MK-7) · 90 mcg. Optional version available without K2." },
      { label: "Take it", value: "Morning, with food. Vitamin D is fat-soluble, so breakfast helps." },
      {
        label: "Supports",
        value: (
          <>
            Immune function<Star /> and healthy bones.<Star />
          </>
        ),
      },
    ],
  },
  {
    id: "iron",
    name: "Midas Iron",
    eyebrow: "PM capsule",
    tagline: (
      <>
        Gentle iron that won&apos;t upset your stomach.<Star />
      </>
    ),
    gradient: IRON_GRADIENT,
    tone: "ember",
    rows: [
      { label: "Iron", value: "Iron bisglycinate chelate · 18 mg elemental iron (27 mg option)." },
      { label: "Why this form", value: "Bound to glycine, so it's generally easier on the stomach than ferrous sulfate." },
      { label: "Take it", value: "Evening. Keep 2 hours away from coffee, tea, calcium and dairy — they reduce absorption." },
      {
        label: "Not for",
        value: (
          <>
            Post-menopausal women and anyone unsure should{" "}
            <Link href="/quiz" className="text-gold-deep underline underline-offset-4 hover:text-ink">
              test first
            </Link>{" "}
            or ask a doctor.
          </>
        ),
      },
    ],
  },
];

const steps = [
  {
    n: "01",
    title: "Third-party tested",
    text: "Every batch tested for potency and heavy metals by an independent lab (placeholder for the portfolio version).",
  },
  { n: "02", title: "Your baseline", text: "The Starter Kit's finger-prick test measures ferritin and vitamin D before you start." },
  { n: "03", title: "Retest at 12 weeks", text: "Results take weeks. Retest, then adjust — or stop if you don't need it." },
];

export default function WhatsInsidePage() {
  return (
    <>
      <section className="gutter pb-[72px] pt-36  md:pt-44 lg:pt-52">
        <div className="mx-auto flex max-w-[1488px] flex-col gap-5">
          <Eyebrow>What&apos;s inside</Eyebrow>
          <h1 className="font-display max-w-[14ch] text-5xl leading-[0.98] sm:text-7xl lg:text-8xl">
            No proprietary blends. Every milligram, listed.
          </h1>
          <p className="max-w-[46ch] text-[1.1875rem] text-ink-soft">
            Two capsules, three ingredients. Here&apos;s each form, each dose, and why it&apos;s there.
          </p>
        </div>
      </section>

      {capsules.map((c, i) => (
        <section key={c.id} aria-labelledby={c.id} className={`gutter  ${i === capsules.length - 1 ? "pb-24" : "pb-[72px]"}`}>
          <Reveal
            className={`mx-auto grid max-w-[1488px] gap-12 rounded-[28px] p-8 sm:p-10 lg:grid-cols-[1fr_2fr] lg:p-14 ${
              c.tone === "gold" ? "bg-sand [&_a]:text-ink-soft" : "border border-ember/35"
            }`}
          >
            <div className="flex flex-col gap-[18px]">
              <div className="h-[124px] w-14 rounded-full" style={{ background: c.gradient }} aria-hidden="true" />
              <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${c.tone === "gold" ? "text-ink" : "text-ember"}`}>
                {c.eyebrow}
              </p>
              <h2 id={c.id} className="font-display text-[3.25rem] leading-none">
                {c.name}
              </h2>
              <p className="text-ink-soft">{c.tagline}</p>
            </div>
            <dl className="grid grid-cols-[minmax(120px,200px)_minmax(0,1fr)] self-start border-t-2 border-ink text-base">
              {c.rows.map((r) => (
                <div key={r.label} className="contents">
                  <dt className="border-b border-ink/20 py-4 pr-4 font-semibold">{r.label}</dt>
                  <dd className="border-b border-ink/20 py-4">{r.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          {c.tone === "ember" && (
            <div className="mx-auto mt-6 max-w-[1488px]">
              <IronWarning />
            </div>
          )}
        </section>
      ))}

      <section aria-labelledby="testing" className="bg-ink gutter py-[72px] text-cream  md:py-24 lg:py-[120px]">
        <div className="mx-auto flex max-w-[1488px] flex-col gap-12">
          <h2 id="testing" className="font-display max-w-[16ch] text-[2.5rem] leading-[1.05] sm:text-5xl lg:text-[4rem]">
            Tested twice. Once by us, once by you.
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80} className="flex flex-col gap-2.5 border-t border-cream/30 pt-5">
                <p className="font-display text-[2.5rem] font-normal text-dawn">{s.n}</p>
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="text-cream/80">{s.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="flex flex-wrap gap-3.5">
            <Link
              href="/products/daily-pair"
              className="inline-flex min-h-[54px] items-center rounded-full bg-gold px-[30px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-[#d4a23a]"
            >
              Shop the Pair
            </Link>
            <Link
              href="/products/starter-kit"
              className="inline-flex min-h-[54px] items-center rounded-full border border-cream/40 px-[26px] text-cream transition hover:border-cream"
            >
              See the Starter Kit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
