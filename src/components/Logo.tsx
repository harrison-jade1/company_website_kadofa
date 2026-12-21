import Image from "next/image";
import Link from "next/link";
import { COMPANY_NAME, COMPANY_SHORT } from "@/lib/company";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  invert?: boolean;
};

export function Logo({
  className = "",
  showWordmark = true,
  invert = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label={`${COMPANY_NAME} home`}
    >
      <Image
        src="/logo-mark.png"
        alt=""
        width={381}
        height={353}
        priority
        className="h-9 w-auto object-contain"
      />
      {showWordmark ? (
        <span
          className={`font-display text-[1.2rem] font-semibold tracking-[-0.03em] ${
            invert ? "text-white" : "text-foreground"
          }`}
        >
          {COMPANY_SHORT}
        </span>
      ) : null}
    </Link>
  );
}
