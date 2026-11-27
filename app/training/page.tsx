import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ClosingCta, IronWarning } from "@/components/sections";
import { Button, Eyebrow, Star } from "@/components/ui";

export const metadata: Metadata = {
  title: "Iron for women who train",
  description: "Why runners and gym-goers burn through iron faster, and what to do about it.",
};

const reasons = [
  { n: "01", t: "You sweat it out.", d: "Small amounts of iron leave in sweat. Over a training block, it adds up." },
  { n: "02", t: "Impact costs iron.", d: "Foot-strike on long runs breaks down a small number of red blood cells each session." },
  { n: "03", t: "Training blocks absorption.", d: "For a few hours after hard exercise, a hormone called hepcidin rises and your gut absorbs less iron." },
];

export default function TrainingPage() {
  return (
    <>
      <section className="site-wrap grid items-center gap-12 pt-28  lg:grid-cols-[1.1fr_1fr] lg:pt-32">
        <div>
          <Eyebrow>For women who train</Eyebrow>
          <h1 className="font-display mt-4 text-5xl leading-[0.98] sm:text-7xl">Slower splits might not be your legs.</h1>
          <p className="mt-6 max-w-md text-lg text-ink-soft">
            Runners and regular gym-goers lose iron faster than most. Low stores show up as heavier legs, worse recovery and a ceiling you can&apos;t train through.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/products/starter-kit" variant="ink">Test your ferritin</Button>
            <Button href="/products/daily-pair" variant="ghost">See the Daily Pair</Button>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand">
          <Image src="/images/runner.jpg" alt="A runner on grass with early morning sun behind her" fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="site-wrap mt-32 ">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">Three ways training drains iron.</h2>
        </Reveal>
        <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.n} delay={i * 100}>
              <p className="font-display text-5xl text-gold-deep">{r.n}</p>
              <h3 className="font-display mt-4 text-3xl">{r.t}</h3>
              <p className="mt-2 text-ink-soft">{r.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="site-wrap mt-32 ">
        <Reveal className="rounded-[2rem] bg-sand p-8 sm:p-14">
          <Eyebrow>How to time it</Eyebrow>
          <h2 className="font-display mt-4 max-w-3xl text-4xl leading-tight sm:text-5xl">Take iron in the evening, not straight after a session.</h2>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">
            Absorption dips for a few hours after hard training. A morning workout and an evening capsule keep them apart, which is exactly how the Daily Pair is set up. Midas Iron helps maintain healthy iron stores.<Star />
          </p>
        </Reveal>
        <div className="mx-auto mt-10 max-w-3xl">
          <IronWarning />
        </div>
      </section>

      <ClosingCta title="Know your number, then train on it." />
    </>
  );
}
