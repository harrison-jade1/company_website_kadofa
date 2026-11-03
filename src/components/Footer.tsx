import { COMPANY_EMAIL } from "@/lib/company";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <Logo lockup />
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            US-based, remote-first. Code the Real World.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-muted sm:items-end">
          <a
            href={`mailto:${COMPANY_EMAIL}`}
            className="text-foreground transition hover:text-accent"
          >
            {COMPANY_EMAIL}
          </a>
          <p>Founded September 2026</p>
          <p>© {new Date().getFullYear()} Kevintrolix. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
