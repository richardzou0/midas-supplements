import Link from "next/link";
import { FDA_DISCLAIMER, IRON_WARNING } from "@/lib/products";

const cols = [
  [
    ["/shop", "Shop"],
    ["/whats-inside", "What's inside"],
    ["/quiz", "Quiz"],
  ],
  [
    ["/teams", "Midas for Teams"],
    ["/faq", "FAQ"],
    ["/account", "Account"],
  ],
  [["/training", "Iron for women who train"]],
];

export function Footer() {
  return (
    <footer className="relative bg-sand text-[0.875rem]">
      <div className="site-wrap flex flex-col gap-10 pb-10 pt-16">
        <div className="flex flex-wrap justify-between gap-8">
          <div className="max-w-xs">
            <p className="font-display text-[1.75rem] font-normal">Midas</p>
            <p className="mt-2.5 text-ink-soft">Your daily Midas touch.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-12">
            {cols.map((links, i) => (
              <ul key={i} className="flex flex-col gap-2.5">
                {links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="underline underline-offset-4 hover:text-gold-deep">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
          {/* Trust badges — placeholders until real testing exists */}
          <div className="flex flex-wrap gap-3">
            {["Third-party tested badge", "Certification badge"].map((b) => (
              <span key={b} className="h-fit rounded-[10px] border border-dashed border-ink/35 px-3.5 py-2.5 text-xs text-ink-soft">
                [{b} — placeholder]
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3 border-t border-ink/15 pt-6 text-[0.8125rem] leading-relaxed text-ink-soft">
          <p id="fda-disclaimer" className="scroll-mt-24">*{FDA_DISCLAIMER}</p>
          <p>
            <strong className="text-ink">WARNING:</strong> {IRON_WARNING.replace(/^WARNING:\s*/, "")}
          </p>
          <p>Midas is a fictional brand created for a portfolio project. © 2026</p>
          <p>Photos and video: Pexels. Product images: generated with Google Gemini.</p>
        </div>
      </div>
    </footer>
  );
}
