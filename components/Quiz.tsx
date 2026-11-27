"use client";

import Link from "next/link";
import { useState } from "react";

// Each answer nudges a vitamin D score (d) and an iron score (fe).
// Two answers set flags that override the result for safety.
type Option = { label: string; d: number; fe: number; flag?: "meno" | "pregnant" };
type Question = { q: string; options: Option[] };

const questions: Question[] = [
  {
    q: "On a workday, how much daylight do you actually get?",
    options: [
      { label: "Barely any — I commute in the dark", d: 2, fe: 0 },
      { label: "A lunch walk, maybe", d: 1, fe: 0 },
      { label: "I am outside a lot", d: 0, fe: 0 },
    ],
  },
  {
    q: "When does your energy crash?",
    options: [
      { label: "Around 3pm, like clockwork", d: 1, fe: 1 },
      { label: "All day, honestly", d: 1, fe: 2 },
      { label: "It mostly holds up", d: 0, fe: 0 },
    ],
  },
  {
    q: "Do you have periods?",
    options: [
      { label: "Yes, and they are heavy", d: 0, fe: 2 },
      { label: "Yes", d: 0, fe: 1 },
      { label: "No / post-menopausal", d: 0, fe: -1, flag: "meno" },
      { label: "I'm pregnant or breastfeeding", d: 0, fe: 0, flag: "pregnant" },
    ],
  },
  {
    q: "How often do you train hard (running, lifting, classes)?",
    options: [
      { label: "3+ times a week", d: 0, fe: 2 },
      { label: "Once or twice", d: 0, fe: 1 },
      { label: "Rarely", d: 0, fe: 0 },
    ],
  },
  {
    q: "How often do you eat red meat?",
    options: [
      { label: "Rarely or never", d: 0, fe: 2 },
      { label: "A few times a week", d: 0, fe: 1 },
      { label: "Most days", d: 0, fe: 0 },
    ],
  },
  {
    q: "Has a doctor checked your iron or vitamin D in the last year?",
    options: [
      { label: "No", d: 0, fe: 0 },
      { label: "Yes — and they were low", d: 1, fe: 1 },
      { label: "Yes — they were normal", d: -1, fe: -1 },
    ],
  },
];

type Match = { title: string; copy: string; cta: string; href: string };

function getMatch(answers: Option[]): Match {
  const d = answers.reduce((s, a) => s + a.d, 0);
  const fe = answers.reduce((s, a) => s + a.fe, 0);

  // Safety branches come first, whatever the scores say
  if (answers.some((a) => a.flag === "pregnant")) {
    return {
      title: "Check with your doctor first",
      copy: "Prenatal vitamins usually already include iron and vitamin D, and needs change a lot right now. Bring your questions to your doctor before adding anything.",
      cta: "See the Starter Kit test",
      href: "/products/starter-kit",
    };
  }
  if (answers.some((a) => a.flag === "meno")) {
    return {
      title: "Midas Sun",
      copy: "Start with vitamin D on its own. After menopause most women stop losing iron each month, so test your ferritin with the Starter Kit or your doctor before adding iron.",
      cta: "See Midas Sun",
      href: "/products/sun",
    };
  }
  if (fe >= 4 && d >= 2) {
    return {
      title: "The Daily Pair",
      copy: "Low daylight and a few iron red flags. Sun in the morning, iron at night.",
      cta: "Start your Daily Pair",
      href: "/products/daily-pair",
    };
  }
  if (fe <= 1 && d >= 2) {
    return {
      title: "Midas Sun",
      copy: "Mostly a daylight problem. Start with vitamin D on its own — and check with your doctor before adding iron.",
      cta: "See Midas Sun",
      href: "/products/sun",
    };
  }
  return {
    title: "The Starter Kit",
    copy: "Your answers point both ways. Test first, then start the Pair with real numbers behind it.",
    cta: "Get the Starter Kit",
    href: "/products/starter-kit",
  };
}

export function Quiz() {
  const [answers, setAnswers] = useState<Option[]>([]);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const step = answers.length;
  const done = step >= questions.length;
  const restart = () => {
    setAnswers([]);
    setSent(false);
  };

  if (done) {
    const m = getMatch(answers);
    return (
      <div className="fade-up flex flex-col gap-9">
        <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-gold-deep">Your match</p>
        <h1 className="font-display text-[clamp(48px,7vw,88px)] leading-none">{m.title}</h1>
        <p className="max-w-[40ch] text-xl text-ink-soft">{m.copy}</p>
        <div className="flex flex-wrap items-center gap-3.5">
          <Link
            href={m.href}
            className="inline-flex min-h-14 items-center rounded-full bg-gold px-[30px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-[#d4a23a]"
          >
            {m.cta}
          </Link>
          <button type="button" onClick={restart} className="min-h-12 px-2 text-gold-deep hover:text-ink">
            Retake the quiz
          </button>
        </div>

        <div className="flex flex-col gap-3.5 rounded-[20px] bg-sand p-7">
          {sent ? (
            <p className="font-semibold" role="status">Sent. Check your inbox between meetings.</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="flex flex-col gap-3"
            >
              <label htmlFor="qemail" className="font-semibold">Email me my results and a reminder to retest in 12 weeks</label>
              <div className="flex flex-wrap gap-2.5">
                <input
                  id="qemail"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@work.com"
                  className="min-h-[52px] min-w-0 flex-[1_1_260px] rounded-xl border border-ink/25 bg-white px-[18px] text-ink outline-none focus:border-ink"
                />
                <button type="submit" className="min-h-[52px] rounded-xl bg-ink px-6 font-medium text-cream transition hover:bg-[#3a312b]">
                  See my match
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  const q = questions[step];
  return (
    <div className="flex flex-col gap-9">
      <div className="flex flex-col gap-3.5">
        <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-gold-deep">Burnout or low iron? · 60 seconds</p>
        <div className="flex items-center justify-between text-sm text-ink-soft">
          <span className="tabular-nums">
            Question {step + 1} of {questions.length}
          </span>
          <button type="button" onClick={restart} className="min-h-11 text-gold-deep hover:text-ink">
            Start over
          </button>
        </div>
        <div className="h-1 rounded-sm bg-ink/10" aria-hidden="true">
          <div className="h-1 rounded-sm bg-gold transition-all duration-500" style={{ width: `${Math.round((step / questions.length) * 100)}%` }} />
        </div>
      </div>
      <div key={step} className="fade-up flex flex-col gap-9">
        <h1 className="font-display text-[clamp(36px,5vw,56px)] leading-[1.08]">{q.q}</h1>
        <ul className="flex flex-col gap-3">
          {q.options.map((o) => (
            <li key={o.label}>
              <button
                type="button"
                onClick={() => setAnswers([...answers, o])}
                className="flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl border border-ink/20 bg-white px-6 text-left text-lg text-ink transition hover:border-ink"
              >
                {o.label}
                <span aria-hidden="true" className="text-gold-deep">→</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-sm text-ink-soft">This is a starting point, not a diagnosis. Weeks of exhaustion deserve a doctor&apos;s visit.</p>
    </div>
  );
}
