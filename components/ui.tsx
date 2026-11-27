import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

// The small foil sun mark used in the logo and around the site
export function SunMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1="12"
          y1="2.2"
          x2="12"
          y2="4.6"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          transform={`rotate(${i * 30} 12 12)`}
        />
      ))}
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <SunMark className="h-[22px] w-[22px] text-gold-deep sm:h-[26px] sm:w-[26px]" />
      <span className="font-display text-[1.625rem] font-medium leading-none">Midas</span>
    </span>
  );
}

// Asterisk that links to the FDA disclaimer in the footer
export function Star() {
  return (
    <a
      href="#fda-disclaimer"
      className="ml-px align-super text-[0.7em] text-gold-deep no-underline hover:underline"
      aria-label="See FDA disclaimer"
    >
      *
    </a>
  );
}

type BtnProps = { href: string; children: ReactNode; variant?: "gold" | "ink" | "ghost"; className?: string } & Omit<
  ComponentProps<typeof Link>,
  "href" | "className"
>;

export function Button({ href, children, variant = "gold", className = "", ...rest }: BtnProps) {
  const styles = {
    gold: "bg-gold text-ink hover:bg-[#d4a23a] shadow-[0_8px_30px_-12px_rgba(200,150,46,0.8)]",
    ink: "bg-ink text-cream hover:bg-[#3a312b]",
    ghost: "border border-ink/20 text-ink hover:border-ink/50",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 min-h-12 rounded-full px-7 py-3 text-[1.0625rem] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${styles} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-gold-deep ${className}`}>{children}</p>
  );
}

// Thin-line icons, rounded caps
export function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, ReactNode> = {
    sun: (
      <>
        <circle cx="12" cy="12" r="4" {...p} />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" {...p} />
      </>
    ),
    moon: <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" {...p} />,
    pause: (
      <>
        <circle cx="12" cy="12" r="9" {...p} />
        <path d="M10 9v6M14 9v6" {...p} />
      </>
    ),
    truck: (
      <>
        <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" {...p} />
        <circle cx="7" cy="17.5" r="1.6" {...p} />
        <circle cx="17" cy="17.5" r="1.6" {...p} />
      </>
    ),
    coin: (
      <>
        <circle cx="12" cy="12" r="9" {...p} />
        <path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.5 0-2.5.8-2.5 1.9 0 2.6 5 1.4 5 4.1 0 1.1-1.1 2-2.5 2-1.2 0-2.1-.5-2.6-1.3M12 6.5V8M12 16v1.5" {...p} />
      </>
    ),
    test: (
      <>
        <path d="M9 3h6M10 3v6l-4.5 8.5A2 2 0 0 0 7.3 20.5h9.4a2 2 0 0 0 1.8-3L14 9V3" {...p} />
        <path d="M7.5 15h9" {...p} />
      </>
    ),
    cart: (
      <>
        <path d="M5 8h14l-1.2 11a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3z" {...p} />
        <path d="M9 10V6.5a3 3 0 0 1 6 0V10" {...p} />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8.5" r="3.5" {...p} />
        <path d="M5 20c1.2-3.3 3.8-5 7-5s5.8 1.7 7 5" {...p} />
      </>
    ),
    menu: <path d="M4 8h16M4 16h16" {...p} />,
    close: <path d="M6 6l12 12M18 6L6 18" {...p} />,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" {...p} />,
    coffee: (
      <>
        <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16" {...p} />
        <path d="M8 3.5c0 1 1 1 1 2s-1 1-1 2M12 3.5c0 1 1 1 1 2s-1 1-1 2" {...p} />
      </>
    ),
    stomach: (
      <>
        <path d="M12 3c0 3 1 4 3 4.5 3 .8 5 3 5 6.5a6.5 6.5 0 0 1-6.5 6.5c-2.4 0-4-1-5.5-2.5S5 15 4 15" {...p} />
      </>
    ),
    shield: (
      <>
        <path d="M12 3l7 3v5.5c0 4.4-3 7.8-7 9.5-4-1.7-7-5.1-7-9.5V6z" {...p} />
        <path d="M9 12l2 2 4-4" {...p} />
      </>
    ),
    gift: (
      <>
        <path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13" {...p} />
        <path d="M12 7c-1.5-3-5-3-5-1s3 1 5 1zM12 7c1.5-3 5-3 5-1s-3 1-5 1z" {...p} />
      </>
    ),
    calendar: (
      <>
        <rect x="4" y="5.5" width="16" height="14.5" rx="2" {...p} />
        <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" {...p} />
      </>
    ),
    trend: <path d="M3.5 17l5.5-5.5 4 4L20.5 8M15.5 8h5v5" {...p} />,
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
