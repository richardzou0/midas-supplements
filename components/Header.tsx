"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./cart";
import { Icon, Logo } from "./ui";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/whats-inside", label: "What's inside" },
  { href: "/quiz", label: "Burnout or low iron?" },
  { href: "/teams", label: "For Teams" },
  { href: "/faq", label: "FAQ" },
];

export function Header() {
  const { items, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const count = items.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the page changes
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setMenu(false);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-ink/[0.08] transition-colors duration-500 ${
        scrolled || menu ? "bg-cream/90 backdrop-blur-md" : "bg-cream/0"
      }`}
    >
      {/* Three columns on desktop so the links sit in the true centre of the page */}
      <div className="site-wrap flex h-[68px] items-center justify-between gap-4 sm:h-20 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="Midas home" className="justify-self-start">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-[0.9375rem] text-ink underline-offset-[6px] transition hover:text-gold-deep ${
                path === l.href ? "underline decoration-gold" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 justify-self-end sm:gap-2">
          <Link href="/account" aria-label="Account" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-sand">
            <Icon name="user" className="h-[22px] w-[22px]" />
          </Link>
          {/* The cart only appears once something is in it */}
          {count > 0 && (
            <button onClick={() => setOpen(true)} aria-label={`Cart, ${count} items`} className="relative flex h-11 w-11 items-center justify-center rounded-full hover:bg-sand">
              <Icon name="cart" className="h-[22px] w-[22px]" />
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[0.65rem] font-bold text-ink">
                {count}
              </span>
            </button>
          )}
          <Link
            href="/products/daily-pair"
            className="ml-1 hidden min-h-11 items-center rounded-full bg-ink px-5 text-[0.9375rem] font-medium text-cream transition hover:bg-[#3a312b] sm:inline-flex"
          >
            Start your Daily Pair
          </Link>
          <button
            onClick={() => setMenu((m) => !m)}
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-sand lg:hidden"
          >
            <Icon name={menu ? "close" : "menu"} className="h-[22px] w-[22px]" />
          </button>
        </div>
      </div>

      {menu && (
        <nav aria-label="Mobile" className="gutter border-t border-line pb-8 pt-4 lg:hidden">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-3 font-display text-3xl">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/products/daily-pair"
            className="mt-6 block rounded-full bg-gold py-4 text-center font-semibold text-ink"
          >
            Start your Daily Pair
          </Link>
        </nav>
      )}
    </header>
  );
}
