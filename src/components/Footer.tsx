import {
  COMPANY_CITY,
  COMPANY_EMAIL,
  COMPANY_FOUNDED,
  COMPANY_NAME,
} from "@/lib/company";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-elevated">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-sm font-display text-lg leading-snug text-foreground">
            Our remote talents code the real world
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-muted sm:items-end">
          <a
            href={`mailto:${COMPANY_EMAIL}`}
            className="cursor-pointer text-foreground transition hover:text-copper"
          >
            {COMPANY_EMAIL}
          </a>
          <p>
            {COMPANY_CITY} · Founded {COMPANY_FOUNDED}
          </p>
          <p>
            © {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
