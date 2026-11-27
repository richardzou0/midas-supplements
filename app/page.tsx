import Image from "next/image";
import Link from "next/link";
import { HeroStory } from "@/components/HeroStory";
import { DayTimeline } from "@/components/DayTimeline";
import { UgcClips } from "@/components/UgcClips";
import { Reveal } from "@/components/Reveal";
import { faqs } from "@/lib/content";
import { FaqList, Reviews, SubscriptionTerms } from "@/components/sections";
import { Button, Eyebrow } from "@/components/ui";

const stats = [
  { n: "90%", text: "of the average American's time is spent indoors.", src: "US EPA" },
  { n: "1 in 4", text: "US adults have vitamin D levels below what's considered adequate.", src: "CDC / NHANES" },
  { n: "38%", text: "of young women in the US have low iron stores, most without anemia.", src: "JAMA, 2023" },
];

export default function Home() {
  return (
    <>
      {/* 1. Hero scroll story */}
      <HeroStory />

      {/* 2. The problem in numbers */}
      <section className="site-wrap pt-28  lg:pt-40">
        <Reveal className="max-w-3xl">
          <Eyebrow>The problem, in numbers</Eyebrow>
          <h2 className="font-display mt-4 text-4xl leading-[1.05] sm:text-6xl">
            Tired isn&apos;t always a mood. Sometimes it&apos;s a number.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-y-14 border-t border-line pt-12 lg:grid-cols-3 lg:gap-x-12">
          {stats.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <p className="font-display text-7xl leading-none text-ink sm:text-8xl">{s.n}</p>
              <p className="mt-5 max-w-xs text-lg">{s.text}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-ink-soft">Source: {s.src}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. How the Pair works */}
      <section className="site-wrap mt-32  lg:mt-44">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <Eyebrow>How the Pair works</Eyebrow>
            <h2 className="font-display mt-4 text-4xl leading-[1.05] sm:text-6xl">
              Two capsules, timed around your coffee.
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:justify-self-end">
            <p className="max-w-md text-lg text-ink-soft">
              Vitamin D likes breakfast. Iron hates coffee. So they don&apos;t share a slot, and you don&apos;t have to think about it.
            </p>
          </Reveal>
        </div>
        <div className="mt-16">
          <DayTimeline />
        </div>
      </section>

      {/* 4. Not sure? The test */}
      <section className="site-wrap mt-32  lg:mt-44">
        <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-sand lg:grid-cols-2 lg:gap-0">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[560px]">
            <Image src="/images/kit.jpg" alt="The Midas Starter Kit: a finger-prick test kit beside a pack of gold and copper capsules" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <Reveal className="px-7 pb-12 sm:px-12 lg:py-16">
            <Eyebrow>Not sure?</Eyebrow>
            <h2 className="font-display mt-4 text-4xl leading-[1.05] sm:text-6xl">Find out first.</h2>
            <p className="mt-5 max-w-md text-lg text-ink-soft">
              The Starter Kit is an at-home finger-prick test for vitamin D and ferritin, plus your first 60 days of the Pair. Real numbers, then a plan.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/products/starter-kit" variant="ink">
                Get the Starter Kit · $89
              </Button>
              <Link href="/quiz" className="font-semibold text-gold-deep underline underline-offset-4">
                Or take the 60-second quiz
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Proof */}
      <section className="site-wrap mt-32  lg:mt-44">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>From people with full calendars</Eyebrow>
            <h2 className="font-display mt-4 text-4xl leading-[1.05] sm:text-6xl">Six weeks in.</h2>
          </div>
          <p className="max-w-sm text-ink-soft">4.8 average from 2,140 reviews. (Portfolio concept: reviews are illustrative.)</p>
        </Reveal>
        <div className="mt-12">
          <UgcClips />
        </div>
        <div className="mt-6">
          <Reviews />
        </div>
      </section>

      {/* 6. Subscription terms */}
      <section className="site-wrap mt-32  lg:mt-44">
        <Reveal className="max-w-2xl">
          <Eyebrow>The fine print, in large print</Eyebrow>
          <h2 className="font-display mt-4 text-4xl leading-[1.05] sm:text-6xl">Pause anytime.</h2>
        </Reveal>
        <div className="mt-12">
          <SubscriptionTerms />
        </div>
        <Reveal className="mt-10 flex flex-wrap items-center gap-5">
          <Button href="/products/daily-pair">Start your Daily Pair</Button>
          <Link href="/shop" className="font-semibold underline underline-offset-4">
            See everything
          </Link>
        </Reveal>
      </section>

      {/* 7. FAQ preview */}
      <section className="site-wrap mt-32 grid gap-10 pb-32  lg:mt-44 lg:grid-cols-[1fr_1.6fr] lg:pb-44">
        <Reveal>
          <Eyebrow>Questions</Eyebrow>
          <h2 className="font-display mt-4 text-4xl leading-[1.05] sm:text-5xl">The ones everyone asks.</h2>
          <Link href="/faq" className="mt-6 inline-block font-semibold text-gold-deep underline underline-offset-4">
            All questions
          </Link>
        </Reveal>
        <FaqList items={[faqs[0], faqs[4], faqs[1], faqs[5]]} />
      </section>
    </>
  );
}
