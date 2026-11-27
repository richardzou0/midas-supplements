import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { TeamsForm } from "@/components/TeamsForm";
import { Eyebrow, Icon } from "@/components/ui";
import { getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Midas for Teams",
  description: "The Daily Pair for corporate wellness budgets and team gifting.",
};

function PeopleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-9 w-9 text-gold-deep" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" aria-hidden="true">
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="8" r="3" />
      <path d="M2 20c.8-3 3-5 6-5s5.2 2 6 5M14 15c3 0 5.2 2 6 5" />
    </svg>
  );
}

const reasons = [
  { lead: "Private by default.", text: "You never see who takes what or anyone's test results." },
  { lead: "Works with wellness budgets.", text: "Invoicing, POs and wellness-stipend platform support." },
  { lead: "Honest about it.", text: "A supplement, not a fix for workload. We'll say so in the welcome note." },
];

export default function TeamsPage() {
  const pair = getProduct("daily-pair")!;
  const offers = [
    {
      icon: <PeopleIcon />,
      title: "Team subscriptions",
      text: "Each person gets their own Pair shipped home, paused or resized on their own. You get one invoice.",
      terms: `From 10 people · $${pair.subscribe[30]} per person / month`,
    },
    {
      icon: <Icon name="gift" className="h-9 w-9 text-gold-deep" />,
      title: "Gift boxes",
      text: "A 30-day Pair in a gift box with a card. Good for onboarding, the winter slump, or a team that just shipped.",
      terms: `From 25 boxes · custom card · $${pair.oneTime[30]} per box`,
    },
  ];

  return (
    <>
      <section
        className="gutter pb-16 pt-36  md:pb-24 md:pt-44 lg:pb-32 lg:pt-52"
        style={{ background: "radial-gradient(ellipse 50% 70% at 85% 30%, rgba(246,212,138,0.5), rgba(246,212,138,0) 70%)" }}
      >
        <div className="mx-auto grid max-w-[1488px] items-center gap-12 lg:grid-cols-[3fr_2fr]">
          <div className="flex flex-col gap-5">
            <Eyebrow>Midas for Teams</Eyebrow>
            <h1 className="font-display text-5xl leading-[0.98] sm:text-7xl lg:text-[5.5rem]">A corporate wellness perk people actually use.</h1>
            <p className="max-w-[44ch] text-[1.1875rem] text-ink-soft">
              The Daily Pair for indoor teams — in bulk, as gift boxes, or funded from your wellness budget.
            </p>
            <a
              href="#quote"
              className="inline-flex min-h-[54px] items-center self-start rounded-full bg-gold px-[30px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-[#d4a23a]"
            >
              Request a quote
            </a>
          </div>
          <div className="relative h-[420px] overflow-hidden rounded-[28px] bg-sand">
            <Image
              src="/images/teams.jpg"
              alt="A row of Midas gift boxes with gold ribbon on a sunlit office table"
              fill
              priority
              sizes="(min-width:1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="offers" className="bg-sand gutter py-16  md:py-24 lg:py-28">
        <div className="mx-auto flex max-w-[1488px] flex-col gap-10">
          <h2 id="offers" className="font-display text-4xl sm:text-5xl lg:text-[3.75rem]">
            Two ways to give it.
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {offers.map((o, i) => (
              <Reveal key={o.title} delay={i * 100} className="flex flex-col gap-3.5 rounded-3xl bg-cream p-9">
                {o.icon}
                <h3 className="font-display text-[2rem] font-normal">{o.title}</h3>
                <p className="text-ink-soft">{o.text}</p>
                <p className="text-sm font-semibold">{o.terms}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="why" className="gutter py-16  md:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1488px] gap-8 lg:grid-cols-[1fr_2fr]">
          <h2 id="why" className="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-[3.5rem]">
            Built for people and HR teams.
          </h2>
          <ul className="border-t border-ink/15">
            {reasons.map((r) => (
              <li key={r.lead} className="border-b border-ink/15 py-5">
                <strong className="font-semibold">{r.lead}</strong> {r.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="quote" aria-labelledby="qh" className="scroll-mt-20 bg-ink gutter py-16 text-cream  md:py-24 lg:py-28">
        <div className="mx-auto flex max-w-[1488px] flex-col gap-8">
          <h2 id="qh" className="font-display text-4xl sm:text-5xl lg:text-[3.5rem]">
            Request a quote
          </h2>
          <p className="text-cream/80">We reply within one business day.</p>
          <TeamsForm />
        </div>
      </section>
    </>
  );
}
