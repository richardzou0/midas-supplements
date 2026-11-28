"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { CSSPlugin } from "gsap/CSSPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button, Eyebrow, Star } from "./ui";
import { Reveal } from "./Reveal";

gsap.registerPlugin(ScrollTrigger);
// Changing an SVG's transform origin must never shift its position: otherwise production builds
// place the sun, capsules and labels differently from the preview
CSSPlugin.defaultSmoothOrigin = false;

/*
  The homepage hero: a pinned scroll story in four scenes.
  1. Sunrise (0–20%)   2. The drop (20–45%)   3. What's inside (45–75%)   4. The Daily Pair (75–100%)
  Desktop pins for ~400vh, mobile for ~250vh. Reduced-motion visitors get <HeroStatic /> instead.
*/

const DROP = "M0,-80 C18,-50 55,-12 55,25 A55,55 0 1 1 -55,25 C-55,-12 -18,-50 0,-80 Z";

const callouts = [
  {
    k: "AM · Vitamin D3 + K2",
    line: "The sunlight your calendar doesn't allow.",
    detail: "2,000 IU D3 · 90 mcg K2 (MK-7) · with breakfast",
    tone: "text-gold-deep",
    border: "border-ink/12",
  },
  {
    k: "PM · Iron bisglycinate",
    line: "Gentle iron that won't upset your stomach.",
    star: true,
    detail: "18 mg elemental iron · away from coffee and calcium",
    tone: "text-ember",
    border: "border-ember/30",
  },
  {
    k: "Benefits",
    line: (
      <>
        Supports energy<Star /> and immune function.<Star />
      </>
    ),
    tone: "text-ink-soft",
    border: "border-ink/12",
  },
];

export function HeroStory() {
  const reduced = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  return reduced ? <HeroStatic /> : <HeroAnimated />;
}

function HeroAnimated() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    // Visitors who prefer reduced motion get <HeroStatic />; never start the pinned animation for them
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();

    mm.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023px)" }, (ctx) => {
      const desktop = !!ctx.conditions?.desktop;

      // The stage stays centred; it only rises after the sunrise and settles for each scene
      const stage = desktop
        ? { s1: { x: 0, y: "34svh" }, s2: { x: 0, y: "6svh" }, s3: { x: 0, y: "5svh", scale: 0.9 }, s4: { x: 0, y: "2svh", scale: 1 } }
        : { s1: { x: 0, y: 0 }, s2: { x: 0, y: "2svh" }, s3: { x: 0, y: "14svh", scale: 0.6 }, s4: { x: 0, y: "8svh", scale: 0.85 } };

      // The capsules stand upright, side by side
      const capA = { x: 255, y: 330, rotation: 90 };
      const capB = { x: 345, y: 330, rotation: 90 };

      // Starting state (matches the server-rendered first frame)
      gsap.set(q(".stage"), stage.s1);
      // A big sun, sitting low on the horizon
      gsap.set(q(".sunpart"), { x: 0, y: 160, scale: 2.1, opacity: 1, transformOrigin: "50% 50%", smoothOrigin: false });
      gsap.set(q("#halo"), { x: 0, y: 160, opacity: 0.5, scale: 1.8, transformOrigin: "50% 50%", smoothOrigin: false });
      gsap.set(q("#drop"), { x: 300, y: 175, scale: 0.3, opacity: 0, transformOrigin: "50% 50%" });
      gsap.set(q("#glass"), { x: 300, y: 330, scale: 1.3, opacity: 0, transformOrigin: "50% 50%" });
      gsap.set(q(".trail"), { x: 300, y: 225, opacity: 0 });
      gsap.set(q(".spray"), { x: 300, y: 410, opacity: 0 });
      gsap.set([q("#sheet"), q(".ripple")], { x: 300, y: 412, scale: 0.4, opacity: 0, transformOrigin: "50% 50%" });
      gsap.set(q(".pill-line"), { strokeDashoffset: 1, opacity: 0 });
      gsap.set(q(".pill-dot"), { opacity: 0 });
      gsap.set(q(".pilldesc"), { autoAlpha: 0, x: -12 });
      gsap.set([q("#capA"), q("#capB"), q("#capBGold"), q("#coreA")], { x: 300, y: 330, scale: 0, rotation: 0, transformOrigin: "50% 50%" });
      gsap.set([q("#hlA"), q("#hlB")], { opacity: 0 });
      gsap.set([q("#capA"), q("#capBGold"), q("#coreA")], { opacity: 1 });
      gsap.set(q("#capB"), { opacity: 0 });
      gsap.set(q(".copy:not(.copy-1)"), { autoAlpha: 0, y: 24 });
      gsap.set(q(".callout"), { autoAlpha: 0, y: 16 });
      gsap.set(q(".prog-fill"), { scaleY: 0, transformOrigin: "50% 0%" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: desktop ? "+=300%" : "+=150%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      // Progress rail on the right: one bar per scene
      [
        [0, 20],
        [20, 25],
        [45, 30],
        [75, 25],
      ].forEach(([at, d], i) => tl.to(q(`.prog-fill-${i + 1}`), { scaleY: 1, duration: d }, at));

      // Scene 1 — Sunrise: the sun climbs and the page warms toward Dawn
      tl.to(q(".sunpart"), { y: 0, duration: 18, ease: "power1.out" }, 0)
        .to(q("#halo"), { y: 0, opacity: 1, scale: 2.6, duration: 18, ease: "power1.out" }, 0)
        .to(q(".glow"), { opacity: 1, scale: 1.15, duration: 20 }, 0)
        .to(q(".warm"), { opacity: 0.75, duration: 20 }, 0)
        .to(q(".copy-1"), { autoAlpha: 0, y: -24, duration: 3 }, 17);

      // Scene 2 — The drip: the sun lifts, a bead of gold swells on its underside, stretches, lets go and falls
      tl.to(q(".stage"), { ...stage.s2, duration: 6, ease: "power2.inOut" }, 18)
        .to(q("#horizon"), { opacity: 0, duration: 5 }, 20)
        .to(q(".copy-2"), { autoAlpha: 1, y: 0, duration: 3 }, 21)
        .to(q(".sunpart"), { y: -170, scale: 0.7, duration: 7, ease: "power2.inOut" }, 20)
        .to(q("#halo"), { y: -170, scale: 0.9, duration: 7, ease: "power2.inOut" }, 20)
        .set(q("#drop"), { opacity: 1 }, 24)
        // swell: a bulge grows from the sun's lower edge
        .to(q("#drop"), { y: 195, scale: 0.5, duration: 6, ease: "power1.out" }, 25)
        // stretch: the neck thins as the bead gets heavy
        .to(q("#drop"), { y: 222, scaleX: 0.42, scaleY: 0.72, duration: 3, ease: "power1.in" }, 31)
        // snap: it lets go
        .to(q("#drop"), { y: 245, scaleX: 0.5, scaleY: 0.5, duration: 1 }, 34)
        // fall, then a soft landing
        .to(q("#drop"), { y: 330, scaleX: 0.85, scaleY: 0.95, duration: 5, ease: "power2.in" }, 35)
        .to(q("#drop"), { scaleX: 1.05, scaleY: 0.8, duration: 1 }, 40)
        .to(q("#drop"), { scale: 1.3, duration: 4, ease: "back.out(2)" }, 41)
        // the sun has given its gold, and fades up and away
        .to(q(".sunpart"), { y: -200, opacity: 0, duration: 6 }, 36)
        .to(q("#halo"), { y: -200, opacity: 0, duration: 6 }, 36);
      q(".trail").forEach((t: Element, i: number) => {
        tl.to(t, { opacity: 0.85 - i * 0.2, duration: 1 }, 34.5)
          .to(t, { y: 330 - 34 * (i + 1), duration: 5 + i, ease: "power2.in" }, 34.5)
          .to(t, { opacity: 0, y: 320, duration: 2 }, 40 + i * 0.5);
      });
      tl.to(q(".copy-2"), { autoAlpha: 0, y: -24, duration: 3 }, 42);

      // Scene 3 — What's inside: back to centre, the drop turns glassy, callouts arrive one at a time
      tl.to(q(".stage"), { ...stage.s3, duration: 5, ease: "power2.inOut" }, 42)
        .to(q("#drop"), { opacity: 0.8, duration: 4 }, 45)
        .to(q("#glass"), { opacity: 1, duration: 4 }, 45)
        .to(q("#orbit"), { opacity: 1, duration: 4 }, 45)
        .to(q("#orbitRing"), { rotation: 70, svgOrigin: "300 330", duration: 32 }, 45)
        .to(q(".copy-3"), { autoAlpha: 1, y: 0, duration: 3 }, 45);
      [49, 56, 63].forEach((at, i) => {
        tl.to(q(`.callout-${i + 1}`), { autoAlpha: 1, y: 0, duration: 3, ease: "power2.out" }, at).to(
          q(`#dot-${i + 1}`),
          { attr: { r: 7 }, opacity: 1, duration: 3 },
          at
        );
      });

      // Scene 4 — The Daily Pair: the drop falls one last time and splashes. Two capsules rise out of the splash:
      // gold for the morning, and one that turns copper for the evening. A line from each says when to take it.
      tl.to([q(".copy-3"), q(".callout"), q("#orbit")], { autoAlpha: 0, duration: 3 }, 75)
        .to(q(".stage"), { ...stage.s4, duration: 6, ease: "power2.inOut" }, 76)
        .to(q("#glass"), { opacity: 0, duration: 2 }, 76)
        .to(q("#drop"), { opacity: 1, duration: 2 }, 76)
        // a small lift, then the fall
        .to(q("#drop"), { y: 300, scale: 1.1, duration: 3, ease: "power1.out" }, 77)
        .to(q("#drop"), { y: 395, scale: 1, duration: 2, ease: "power2.in" }, 80)
        // impact: the drop flattens and is gone in an instant...
        .to(q("#drop"), { y: 412, scaleX: 1.6, scaleY: 0.35, duration: 1, ease: "power2.out" }, 82)
        .to(q("#drop"), { opacity: 0, scaleX: 2.4, scaleY: 0.15, duration: 1 }, 83)
        // ...spreading like water: a thin sheet of gold that fans out almost edge to edge and fades
        .set(q("#sheet"), { opacity: 0.95 }, 82.5)
        .to(q("#sheet"), { scaleX: 11, scaleY: 1.4, duration: 7, ease: "power2.out" }, 82.5)
        .to(q("#sheet"), { opacity: 0, duration: 7, ease: "power1.in" }, 82.5)
        .set([q("#capA"), q("#capB")], { x: 300, y: 412, scale: 0.15, rotation: 90 }, 83)
        .to(q("#capA"), { x: capA.x, y: capA.y, scale: 1, duration: 6, ease: "power3.out" }, 83)
        .to(q("#capB"), { x: capB.x, y: capB.y, scale: 1, duration: 6, ease: "power3.out" }, 83)
        .fromTo(q("#capB"), { opacity: 0 }, { opacity: 1, duration: 5, immediateRender: false }, 85)
        .to(q("#capBGold"), { opacity: 0, duration: 5 }, 85)
        .to([q("#hlA"), q("#hlB")], { opacity: 1, duration: 3 }, 89)
        .to(q(".copy-4"), { autoAlpha: 1, y: 0, duration: 5, ease: "power2.out" }, 86);
      // ripples run outwards
      q(".ripple").forEach((r: Element, i: number) => {
        tl.set(r, { opacity: 0.5 }, 82.5 + i)
          .to(r, { scaleX: 8 + i * 3, scaleY: 3 + i, opacity: 0, duration: 6, ease: "power2.out" }, 82.5 + i);
      });
      // a fine spray flies outwards and fades in the air (it never comes back to the capsules)
      q(".spray").forEach((d: Element, i: number) => {
        const side = i % 2 ? 1 : -1;
        const dx = side * (130 + ((i * 53) % 9) * 38);
        const dy = -(20 + ((i * 37) % 7) * 16);
        tl.set(d, { opacity: 0.9 }, 82.5)
          .to(d, { x: 300 + dx, duration: 5, ease: "power2.out" }, 82.5)
          .to(d, { y: 410 + dy, duration: 3, ease: "power2.out" }, 82.5)
          .to(d, { y: 418 + dy / 2, duration: 2, ease: "power1.in" }, 85.5)
          .to(d, { opacity: 0, duration: 3 }, 84.5);
      });
      if (desktop) {
        // the lines draw out from each capsule, then the notes appear
        tl.to(q(".pill-dot"), { opacity: 1, duration: 1 }, 89)
          .set(q(".pill-line"), { opacity: 1 }, 89)
          .to(q(".pill-line-1"), { strokeDashoffset: 0, duration: 4, ease: "power1.inOut" }, 89)
          .to(q(".pill-line-2"), { strokeDashoffset: 0, duration: 4, ease: "power1.inOut" }, 90)
          .to(q(".pilldesc-1"), { autoAlpha: 1, x: 0, duration: 3, ease: "power2.out" }, 92)
          .to(q(".pilldesc-2"), { autoAlpha: 1, x: 0, duration: 3, ease: "power2.out" }, 93);
      } else {
        tl.to(q(".cap-label"), { opacity: 1, duration: 3 }, 89);
      }
      tl.to({}, { duration: 4 }, 96);

      // Keep highlights glued to their capsules
      tl.eventCallback("onUpdate", () => {
        gsap.set(q("#hlA"), { x: gsap.getProperty(q("#capA")[0], "x"), y: gsap.getProperty(q("#capA")[0], "y"), rotation: gsap.getProperty(q("#capA")[0], "rotation"), scale: gsap.getProperty(q("#capA")[0], "scale"), transformOrigin: "50% 220%" });
        // AM / PM labels ride just under their capsules, so they always line up
        (["A", "B"] as const).forEach((k) => {
          const cap = q(`#cap${k}`)[0];
          const sc = Number(gsap.getProperty(cap, "scale"));
          gsap.set(q(`#lbl${k}`), { attr: { x: gsap.getProperty(cap, "x"), y: Number(gsap.getProperty(cap, "y")) + 82 * sc + 34 } });
        });
        gsap.set(q("#coreA"), { x: gsap.getProperty(q("#capA")[0], "x"), y: gsap.getProperty(q("#capA")[0], "y"), rotation: gsap.getProperty(q("#capA")[0], "rotation"), scale: gsap.getProperty(q("#capA")[0], "scale"), transformOrigin: "50% 50%" });
        gsap.set(q("#capBGold"), { x: gsap.getProperty(q("#capB")[0], "x"), y: gsap.getProperty(q("#capB")[0], "y"), rotation: gsap.getProperty(q("#capB")[0], "rotation"), scale: gsap.getProperty(q("#capB")[0], "scale"), transformOrigin: "50% 50%" });
        gsap.set(q("#hlB"), { x: gsap.getProperty(q("#capB")[0], "x"), y: gsap.getProperty(q("#capB")[0], "y"), rotation: gsap.getProperty(q("#capB")[0], "rotation"), scale: gsap.getProperty(q("#capB")[0], "scale"), transformOrigin: "50% 220%" });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    // The wrapper keeps React's DOM intact when the scroll pin wraps the section
    <div>
      <section ref={root} aria-label="Midas: from sunlight to the Daily Pair" className="relative h-[100svh] overflow-hidden">
        {/* Light that grows */}
        <div className="warm pointer-events-none absolute inset-0 bg-[#f7e7c6] opacity-0" />
        <div
          className="glow pointer-events-none absolute inset-0 opacity-40"
          style={{ background: "radial-gradient(60% 55% at 50% 78%, rgba(246,212,138,0.75) 0%, rgba(246,212,138,0.25) 40%, transparent 72%)" }}
        />

        {/* Visual stage — moves between scenes */}
        <div className="stage absolute left-1/2 top-[64%] aspect-square w-[min(88vw,46svh)] -translate-x-1/2 -translate-y-1/2 lg:top-1/2 lg:w-[min(48vw,78svh)]">

          <svg viewBox="0 0 600 600" className="relative h-full w-full overflow-visible" role="img" aria-label="A rising sun melts into a gold drop that splits into a gold morning capsule and a copper evening capsule">
            <defs>
              <radialGradient id="sunGrad" cx="50%" cy="46%" r="58%">
                <stop offset="0%" stopColor="#FFF8E6" />
                <stop offset="32%" stopColor="#FBE3A4" />
                <stop offset="72%" stopColor="#EEC468" />
                <stop offset="100%" stopColor="#DDA845" />
              </radialGradient>
              <radialGradient id="sheenGrad" cx="44%" cy="38%" r="60%">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.7" />
                <stop offset="45%" stopColor="#fff" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="dropGrad" cx="40%" cy="64%" r="70%">
                <stop offset="0%" stopColor="#FBE3A4" />
                <stop offset="50%" stopColor="#E3B252" />
                <stop offset="100%" stopColor="#BF8A2A" />
              </radialGradient>
              <radialGradient id="sheetGrad">
                <stop offset="0%" stopColor="#E3B252" stopOpacity="0.9" />
                <stop offset="45%" stopColor="#EEC468" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F6D48A" stopOpacity="0" />
              </radialGradient>
              <filter id="corona" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="16" />
              </filter>
              {/* Translucent amber softgel, like the vitamin D capsules in the Starter Kit photo */}
              <linearGradient id="goldCap" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8F5200" stopOpacity="0.95" />
                <stop offset="14%" stopColor="#E09A00" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#FFC61F" stopOpacity="0.62" />
                <stop offset="86%" stopColor="#E09A00" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#8A4E00" stopOpacity="0.95" />
              </linearGradient>
              <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF6C2" stopOpacity="0.85" />
                <stop offset="60%" stopColor="#FFE07A" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#FFE07A" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="copperCap" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B8774F" />
                <stop offset="50%" stopColor="#8A4B2A" />
                <stop offset="100%" stopColor="#66351C" />
              </linearGradient>
              <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.7" />
                <stop offset="45%" stopColor="#fff" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#F6D48A" stopOpacity="0.35" />
              </linearGradient>
              <radialGradient id="haloGrad">
                <stop offset="0%" stopColor="#F6D48A" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#F6D48A" stopOpacity="0" />
              </radialGradient>
              {/* Gooey filter: makes the sun, drop and capsules behave like liquid */}
              <filter id="goo" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="blur" />
                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" result="goo" />
                <feComposite in="SourceGraphic" in2="goo" operator="atop" />
              </filter>
              <clipPath id="aboveHorizon">
                <rect x="0" y="-400" width="600" height="780" />
              </clipPath>
            </defs>

            <circle id="halo" cx="300" cy="285" r="190" fill="url(#haloGrad)" transform="translate(300 445) scale(1.8) translate(-300 -285)" opacity="0.5" />

            <line id="horizon" x1="-200" y1="380" x2="800" y2="380" stroke="#1F1A17" strokeOpacity="0.4" strokeWidth="1.2" />


            {/* Soft corona behind the sun, so its edge reads as light rather than a solid disc */}
            <g clipPath="url(#aboveHorizon)">
              <circle className="sunpart" cx="300" cy="285" r="104" fill="#F6D48A" opacity="0.9" filter="url(#corona)" transform="translate(300 445) scale(2.1) translate(-300 -285)" />
            </g>

            <g filter="url(#goo)">
              {/* The drop sits behind the sun, so it only shows once it bulges out of the sun's underside */}
              <circle className="trail" r="7" fill="#E3B252" opacity="0" />
              <circle className="trail" r="5" fill="#E3B252" opacity="0" />
              <circle className="trail" r="3.5" fill="#E3B252" opacity="0" />
              <path id="drop" d={DROP} fill="url(#dropGrad)" opacity="0" />
              <g clipPath="url(#aboveHorizon)">
                <circle id="sun" className="sunpart" cx="300" cy="285" r="90" fill="url(#sunGrad)" transform="translate(300 445) scale(2.1) translate(-300 -285)" />
              </g>
            </g>

            {/* The capsules (outside the liquid filter, so the gold one stays see-through) */}
            <g>
              <rect id="capA" x="-82" y="-31" width="164" height="62" rx="31" fill="url(#goldCap)" opacity="0" />
              <rect id="capB" x="-82" y="-31" width="164" height="62" rx="31" fill="url(#copperCap)" opacity="0" />
              <rect id="capBGold" x="-82" y="-31" width="164" height="62" rx="31" fill="url(#goldCap)" opacity="0" />
            </g>

            {/* The splash: a fading sheet of gold, ripples and a fine spray, drawn outside the liquid filter so it disperses like water */}
            <ellipse id="sheet" rx="60" ry="9" fill="url(#sheetGrad)" opacity="0" />
            {[0, 1].map((i) => (
              <ellipse key={i} className="ripple" rx="60" ry="9" fill="none" stroke="#C8962E" strokeWidth="0.6" opacity="0" vectorEffect="non-scaling-stroke" />
            ))}
            {Array.from({ length: 16 }).map((_, i) => (
              <circle key={i} className="spray" r={[2.5, 1.6, 3.2, 1.2, 2, 2.8, 1.4, 2.2][i % 8]} fill="#D9A441" opacity="0" />
            ))}

            {/* Highlight on the sun's surface */}
            <g clipPath="url(#aboveHorizon)">
              <circle className="sunpart" cx="300" cy="285" r="90" fill="url(#sheenGrad)" transform="translate(300 445) scale(2.1) translate(-300 -285)" />
            </g>

            {/* Glass sheen for scene 3 and capsule highlights for scene 4 */}
            <g id="glass" opacity="0">
              <path d={DROP} fill="url(#glassGrad)" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.2" />
              <path d="M-30,10 C-32,-8 -22,-26 -12,-38" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.8" />
            </g>
            <rect id="coreA" x="-66" y="-15" width="132" height="30" rx="15" fill="url(#coreGrad)" opacity="0" />
            <rect id="hlA" x="-62" y="-22" width="124" height="7" rx="3.5" fill="#fff" opacity="0" fillOpacity="0.75" />
            <rect id="hlB" x="-62" y="-22" width="124" height="10" rx="5" fill="#fff" opacity="0" fillOpacity="0.3" />

            <g id="orbit" opacity="0">
              <circle id="orbitRing" cx="300" cy="330" r="235" fill="none" stroke="#1F1A17" strokeOpacity="0.22" strokeDasharray="6 7" strokeWidth="1.5" />
              <circle id="dot-1" cx="503" cy="213" r="0" fill="#8F6417" opacity="0" />
              <circle id="dot-2" cx="80" cy="410" r="0" fill="#8A4B2A" opacity="0" />
              <circle id="dot-3" cx="300" cy="565" r="0" fill="#1F1A17" fillOpacity="0.35" opacity="0" />
            </g>

            {/* Leader lines from each capsule to its note (desktop) */}
            <g className="hidden lg:inline" fill="none" strokeWidth="1.2" strokeLinecap="round">
              <circle className="pill-dot" cx="255" cy="262" r="4" fill="#8F6417" />
              <path className="pill-line pill-line-1" d="M255 262 L305 205 L612 205" stroke="#8F6417" pathLength={1} strokeDasharray="1" />
              <circle className="pill-dot" cx="345" cy="395" r="4" fill="#8A4B2A" />
              <path className="pill-line pill-line-2" d="M345 395 L395 448 L612 448" stroke="#8A4B2A" pathLength={1} strokeDasharray="1" />
            </g>

            <text id="lblA" className="cap-label" textAnchor="middle" opacity="0" fill="#8F6417" style={{ fontFamily: "var(--font-body)", fontSize: 24, fontWeight: 600 }}>
              AM
            </text>
            <text id="lblB" className="cap-label" textAnchor="middle" opacity="0" fill="#8A4B2A" style={{ fontFamily: "var(--font-body)", fontSize: 24, fontWeight: 600 }}>
              PM
            </text>
          </svg>

          {/* What each capsule is, and when (desktop) */}
          {[
            { k: "AM · Midas Sun", t: "With breakfast.", d: "Vitamin D3 2,000 IU + K2 90 mcg. D is fat-soluble, so it wants food.", tone: "text-gold-deep", top: "calc(34.2% - 0.6rem)" },
            { k: "PM · Midas Iron", t: "Before bed.", d: "18 mg gentle iron bisglycinate, two hours clear of coffee, tea and calcium.", tone: "text-ember", top: "calc(74.7% - 0.6rem)" },
          ].map((p, i) => (
            <div key={p.k} className={`pilldesc pilldesc-${i + 1} invisible absolute left-[104%] hidden w-[250px] lg:block`} style={{ top: p.top }}>
              <p className={`text-[0.75rem] font-semibold uppercase tracking-[0.14em] ${p.tone}`}>{p.k}</p>
              <p className="font-display mt-1.5 text-2xl leading-tight">{p.t}</p>
              <p className="mt-1.5 text-sm text-ink-soft">{p.d}</p>
            </div>
          ))}

          {/* Desktop callouts sit around the drop */}
          {callouts.map((c, i) => (
            <div
              key={c.k}
              className={`callout callout-${i + 1} invisible absolute hidden flex-col gap-2 rounded-2xl border bg-cream px-6 py-5 shadow-[0_10px_30px_rgba(31,26,23,0.06)] lg:flex ${c.border} ${
                ["left-[84%] top-[2%] w-[330px]", "right-[88%] top-[40%] w-[330px]", "left-1/2 top-[94%] w-[350px] -translate-x-1/2 text-center"][i]
              }`}
            >
              <p className={`text-[0.75rem] font-semibold uppercase tracking-[0.14em] ${c.tone}`}>{c.k}</p>
              <p className={`font-display leading-[1.2] ${i === 2 ? "text-[1.375rem]" : "text-2xl"}`}>
                {c.line}
                {c.star && <Star />}
              </p>
              {c.detail && <p className="text-sm text-ink-soft">{c.detail}</p>}
            </div>
          ))}
        </div>

        {/* Copy — one idea per scene, each placed where its frame puts it */}
        <div className="copy copy-1 absolute inset-x-0 top-[13svh] flex flex-col items-center px-[var(--gutter)] text-center lg:top-[19svh]">
          <span className="hidden lg:block">
            <Eyebrow>Vitamin D + gentle iron, for days spent indoors</Eyebrow>
          </span>
          <h1 className="font-display text-[4.25rem] leading-[0.95] tracking-[-0.02em] lg:mt-5 lg:text-[clamp(5rem,10vw,9rem)]">Not just burnout.</h1>
          <p className="mt-5 max-w-[28ch] text-ink-soft lg:max-w-[38ch] lg:text-[1.1875rem]">
            If your 3pm feels like midnight, it might be low vitamin D or iron. <span className="hidden lg:inline">Your daily Midas touch.</span>
          </p>
          <div className="mt-8 hidden flex-wrap justify-center gap-3 lg:flex">
            <Button href="/products/daily-pair">Start your Daily Pair</Button>
            <Button href="/quiz" variant="ghost">
              Take the 60-second quiz
            </Button>
          </div>
        </div>

        <div className="copy copy-2 invisible absolute inset-x-0 top-[12svh] px-[var(--gutter)] lg:left-[var(--edge)] lg:right-auto lg:top-1/2 lg:w-[min(440px,29vw)] lg:-translate-y-1/2 lg:px-0">
          <h2 className="font-display text-[2.5rem] leading-[1.02] lg:text-[clamp(2.75rem,3.9vw,4rem)]">You spend your best hours indoors. So does your vitamin D.</h2>
          <p className="mt-5 max-w-[30ch] text-ink-soft lg:mt-7 lg:text-[1.1875rem]">Back-to-back meetings, little daylight from October to March.</p>
        </div>

        <div className="copy copy-3 invisible absolute inset-x-0 top-[11svh] px-[var(--gutter)] lg:top-[12.5svh]">
          <h2 className="font-display text-[2.25rem] leading-[1.05] lg:text-center lg:text-[3.5rem]">What&apos;s inside, and why.</h2>
          {/* Mobile callouts stack under the headline */}
          <ul className="mt-5 space-y-2.5 lg:hidden">
            {callouts.map((c, i) => (
              <li key={c.k} className={`callout callout-${i + 1} invisible rounded-2xl border bg-cream px-4 py-3 ${c.border}`}>
                <p className={`text-[0.7rem] font-semibold uppercase tracking-[0.14em] ${c.tone}`}>{c.k}</p>
                <p className="font-display mt-1 text-[1.15rem] leading-snug">
                  {c.line}
                  {c.star && <Star />}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="copy copy-4 invisible absolute inset-x-0 top-[11svh] px-[var(--gutter)] lg:left-[var(--edge)] lg:right-auto lg:top-1/2 lg:w-[min(430px,28vw)] lg:-translate-y-1/2 lg:px-0">
          <h2 className="font-display text-[2.6rem] leading-[1] lg:text-[clamp(3rem,4.4vw,4.25rem)] lg:leading-[0.98]">Sun in the morning. Iron at night.</h2>
          <p className="mt-4 text-ink-soft lg:mt-7 lg:text-[1.1875rem]">The Daily Pair. Two capsules, one pack, from $1.00 a day.</p>
          <div className="mt-6 flex flex-col gap-3 lg:mt-9 lg:flex-row lg:items-center lg:gap-5">
            <Button href="/products/daily-pair" className="justify-center lg:min-h-14 lg:px-8">
              Start your Daily Pair
            </Button>
            <p className="text-center text-[0.9375rem] text-ink-soft lg:text-left">
              Pause anytime.{" "}
              <Link href="/quiz" className="text-gold-deep underline underline-offset-4 lg:hidden">
                Not sure? Take the quiz
              </Link>
            </p>
          </div>
        </div>

        {/* Scene progress rail */}
        <div aria-hidden="true" className="absolute right-[var(--edge)] top-1/2 hidden -translate-y-1/2 flex-col gap-2.5 lg:flex">
          {[48, 60, 72, 60].map((h, i) => (
            <div key={i} className="relative w-1 overflow-hidden rounded-sm bg-ink/15" style={{ height: h }}>
              <div className={`prog-fill prog-fill-${i + 1} absolute inset-0 bg-gold`} />
            </div>
          ))}
        </div>

        <p className="copy copy-1 pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.14em] text-ink-soft">
          Scroll<span className="hidden lg:inline"> — the sun rises</span>
        </p>
      </section>
    </div>
  );
}

// Reduced-motion version: the four scenes as calm, stacked panels that fade in
function HeroStatic() {
  const scenes = [
    {
      art: (
        <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden="true">
          <defs>
            <clipPath id="hz">
              <rect width="200" height="80" />
            </clipPath>
          </defs>
          <circle cx="100" cy="80" r="38" fill="#C8962E" clipPath="url(#hz)" />
          <line x1="20" y1="80" x2="180" y2="80" stroke="#1F1A17" strokeOpacity="0.35" />
        </svg>
      ),
      h: <h1 className="font-display text-6xl leading-none sm:text-8xl">Not just burnout.</h1>,
      p: "If your 3pm feels like midnight, it might be low vitamin D or iron. Your daily Midas touch.",
    },
    {
      art: (
        <svg viewBox="-80 -100 160 200" className="h-full w-full" aria-hidden="true">
          <path d={DROP} fill="#C8962E" />
        </svg>
      ),
      h: <h2 className="font-display text-4xl leading-tight sm:text-6xl">You spend your best hours indoors. So does your vitamin D.</h2>,
      p: "Back-to-back meetings, little daylight from October to March.",
    },
    {
      art: (
        <svg viewBox="-110 -110 220 220" className="h-full w-full" aria-hidden="true">
          <circle r="100" fill="none" stroke="#1F1A17" strokeOpacity="0.22" strokeDasharray="6 7" />
          <path d={DROP} fill="#C8962E" opacity="0.8" transform="scale(0.9)" />
        </svg>
      ),
      h: <h2 className="font-display text-4xl sm:text-6xl">What&apos;s inside, and why.</h2>,
      list: true,
    },
    {
      art: (
        <svg viewBox="0 0 220 160" className="h-full w-full" aria-hidden="true">
          <rect x="78" y="20" width="26" height="100" rx="13" fill="#C8962E" />
          <rect x="116" y="20" width="26" height="100" rx="13" fill="#8A4B2A" />
        </svg>
      ),
      h: <h2 className="font-display text-4xl leading-tight sm:text-6xl">Sun in the morning. Iron at night.</h2>,
      p: "The Daily Pair. Two capsules, one pack, from $1.00 a day.",
      cta: true,
    },
  ];

  return (
    <section aria-label="Midas: from sunlight to the Daily Pair" className="relative">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(50% 30% at 50% 10%, rgba(246,212,138,0.55), transparent 70%)" }}
      />
      {scenes.map((s, i) => (
        <Reveal key={i} className="site-wrap relative grid min-h-[80svh] items-center gap-10 py-20 lg:grid-cols-2">
          <div>
            {s.h}
            {s.p && <p className="mt-5 max-w-md text-lg text-ink-soft">{s.p}</p>}
            {s.list && (
              <ul className="mt-6 space-y-3">
                {callouts.map((c) => (
                  <li key={c.k} className={`rounded-2xl border bg-cream px-5 py-4 ${c.border}`}>
                    <p className={`text-[0.75rem] font-semibold uppercase tracking-[0.14em] ${c.tone}`}>{c.k}</p>
                    <p className="font-display mt-1 text-xl">
                      {c.line}
                      {c.star && <Star />}
                    </p>
                    {c.detail && <p className="mt-1 text-sm text-ink-soft">{c.detail}</p>}
                  </li>
                ))}
              </ul>
            )}
            {s.cta && (
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Button href="/products/daily-pair">Start your Daily Pair</Button>
                <span className="text-sm text-ink-soft">
                  Pause anytime.{" "}
                  <Link href="/quiz" className="text-gold-deep underline underline-offset-4">
                    Not sure? Take the quiz
                  </Link>
                </span>
              </div>
            )}
          </div>
          <div className="mx-auto h-56 w-full max-w-sm">{s.art}</div>
        </Reveal>
      ))}
    </section>
  );
}
