"use client";

import { useEffect, useRef } from "react";
import { ugc } from "@/lib/content";

// Short customer clips. They play silently while on screen, and stay still for reduced-motion visitors.
export function UgcClips() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vids = wrap.current?.querySelectorAll("video");
    if (!vids) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }),
      { threshold: 0.4 }
    );
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-4 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
      {ugc.map((c) => (
        <figure key={c.src} className="relative w-[62vw] shrink-0 snap-start overflow-hidden rounded-3xl bg-sand sm:w-auto">
          <video
            src={c.src}
            poster={c.poster}
            muted
            loop
            playsInline
            preload="none"
            className="aspect-[4/5] w-full object-cover"
            aria-label={c.caption}
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent p-4 pt-12 text-cream">
            <p className="font-display text-lg leading-snug">&ldquo;{c.caption}&rdquo;</p>
            <p className="mt-1 text-xs opacity-80">{c.name}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
