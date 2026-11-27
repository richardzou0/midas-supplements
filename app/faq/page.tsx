import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/sections";
import { Eyebrow } from "@/components/ui";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Burnout or low levels, stomach comfort, timing, iron after 50 and subscriptions.",
};

export default function FaqPage() {
  const groups = [...new Set(faqs.map((f) => f.group))];

  return (
    <section className="site-wrap pb-16 pt-36  md:pb-24 md:pt-44 lg:pb-32 lg:pt-52">
      <div className="grid items-start gap-16 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-5">
          <Eyebrow>FAQ</Eyebrow>
          <h1 className="font-display text-5xl leading-none sm:text-7xl lg:text-[5rem]">Fair questions.</h1>
          <p className="text-lg text-ink-soft">Skeptical is good. Here are straight answers.</p>
          <div className="mt-3 flex flex-col gap-3 rounded-[20px] bg-sand p-7">
            <p className="font-display text-[1.625rem] font-normal leading-tight">Not sure? Find out first.</p>
            <p className="text-[0.95rem] text-ink-soft">The Starter Kit tests iron and vitamin D at home.</p>
            <Link
              href="/shop"
              className="inline-flex min-h-12 items-center self-start rounded-full bg-gold px-6 font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-[#d4a23a]"
            >
              Shop
            </Link>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-12">
          {groups.map((g, gi) => (
            <section key={g} className="flex flex-col gap-2">
              <h2 className="mb-2 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">{g}</h2>
              <FaqList items={faqs.filter((f) => f.group === g)} variant="display" name="faq" openFirst={gi === 0} />
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
