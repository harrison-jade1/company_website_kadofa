"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { COMPANY_CALENDLY_URL } from "@/lib/company";
import { Logo } from "./Logo";

const links = [
  { href: "/#solutions", label: "Solutions" },
  { href: "/#about", label: "About" },
  { href: "/#roadmap", label: "Roadmap" },
  { href: "/opportunities", label: "Careers" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = isHome && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        overHero
          ? "bg-transparent"
          : "border-b border-line bg-background/90 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.25rem] sm:px-8">
        <Logo invert={overHero} />

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors ${
                overHero
                  ? "text-white/80 hover:text-white"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href={COMPANY_CALENDLY_URL}
            target="_blank"
            rel="noreferrer"
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              overHero
                ? "bg-white text-accent hover:bg-background"
                : "bg-accent text-white hover:bg-accent-strong"
            }`}
          >
            Book a call
          </a>
        </div>

        <button
          type="button"
          className={`grid h-10 w-10 place-items-center rounded-full border md:hidden ${
            overHero ? "border-white/40 text-white" : "border-line text-foreground"
          }`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-4 flex-col gap-1.5">
            <span
              className={`h-px w-full bg-current transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-full bg-current transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-background px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base text-foreground"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={COMPANY_CALENDLY_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-full bg-accent px-4 py-3 text-center text-sm font-bold text-white"
              onClick={() => setOpen(false)}
            >
              Book a call
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
