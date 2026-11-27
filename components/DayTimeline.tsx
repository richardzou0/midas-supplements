"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "./ui";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { time: "7:30", label: "Breakfast", text: "Gold Sun softgel. Vitamin D needs a little fat to absorb.", icon: "sun", tone: "gold" },
  { time: "9:00", label: "Coffee", text: "Have it. Iron isn't due for hours, so nothing gets in the way.", icon: "coffee", tone: "muted" },
  { time: "15:00", label: "The old 3pm", text: "Results take weeks, not days. Most people give it a full 8–12.", icon: "pause", tone: "muted" },
  { time: "20:30", label: "Evening", text: "Copper Iron capsule, two hours clear of coffee, tea and calcium.", icon: "moon", tone: "ember" },
];

// AM/PM day timeline. The line fills from gold to copper as you scroll.
export function DayTimeline() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tl-fill",
        { scaleX: 0, scaleY: 0 },
        { scaleX: 1, scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 55%", scrub: 0.5 } }
      );
      gsap.utils.toArray<HTMLElement>(".tl-step").forEach((s, i) => {
        gsap.from(s, {
          opacity: 0.25,
          y: 14,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: `top+=${i * 12}% 70%`, end: `top+=${i * 12 + 10}% 60%`, scrub: 0.5 },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative">
      {/* Track: horizontal on desktop, vertical on mobile */}
      <div className="absolute left-[19px] top-2 bottom-2 w-[2px] bg-line lg:left-0 lg:right-0 lg:top-[19px] lg:bottom-auto lg:h-[2px] lg:w-auto">
        <div
          className="tl-fill h-full w-full origin-top lg:origin-left"
          style={{ background: "linear-gradient(to right, #C8962E, #C8962E 30%, #8A4B2A)" }}
        />
      </div>
      <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
        {steps.map((s) => (
          <li key={s.time} className="tl-step flex gap-5 lg:block">
            <span
              className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 bg-cream ${
                s.tone === "gold" ? "border-gold text-gold-deep" : s.tone === "ember" ? "border-ember text-ember" : "border-line text-ink-soft"
              }`}
            >
              <Icon name={s.icon} className="h-5 w-5" />
            </span>
            <div className="lg:mt-6">
              <p className="font-display text-4xl tabular-nums">{s.time}</p>
              <p className="mt-1 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">{s.label}</p>
              <p className="mt-2 max-w-xs text-ink-soft">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
