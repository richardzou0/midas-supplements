"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

// Product photos plus the Supplement Facts panel as the last "slide"
export function ProductGallery({ images, facts, name }: { images: { src: string; alt: string }[]; facts: ReactNode; name: string }) {
  const [active, setActive] = useState(0);
  const slides = [...images.map((i) => ({ kind: "img" as const, ...i })), { kind: "facts" as const, src: "", alt: "Supplement Facts" }];
  const cols = { 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4" }[slides.length] ?? "grid-cols-4";

  return (
    <div className="flex flex-col gap-3.5">
      <div className="relative h-[420px] overflow-hidden rounded-[28px] bg-sand sm:h-[560px]">
        {slides.map((s, i) =>
          s.kind === "img" ? (
            <Image
              key={s.src}
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={`object-cover transition-opacity duration-700 ${active === i ? "opacity-100" : "opacity-0"}`}
            />
          ) : (
            <div
              key="facts"
              className={`absolute inset-0 flex items-center justify-center overflow-y-auto p-6 transition-opacity duration-700 sm:p-12 ${active === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <div className="w-full max-w-md">{facts}</div>
            </div>
          )
        )}
      </div>
      <div className={`grid gap-3.5 ${cols}`} role="tablist" aria-label={`${name} images`}>
        {slides.map((s, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={s.alt}
            onClick={() => setActive(i)}
            className={`relative h-[110px] overflow-hidden rounded-2xl transition ${
              active === i ? "border-2 border-ink" : "border border-ink/15 hover:border-ink/40"
            } ${s.kind === "img" ? "bg-sand" : "bg-white"}`}
          >
            {s.kind === "img" ? (
              <Image src={s.src} alt="" fill sizes="160px" className="object-cover" />
            ) : (
              <span className="flex h-full items-center justify-center px-2 text-center text-xs font-semibold">Supplement Facts</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
