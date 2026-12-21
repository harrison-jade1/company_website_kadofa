import { COMPANY_STANCE_BODY, COMPANY_STANCE_TITLE } from "@/lib/company";

export function CompanyStance({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
        {COMPANY_STANCE_TITLE}
      </p>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        {COMPANY_STANCE_BODY}
      </p>
    </div>
  );
}
