import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  /** Full lockup (mark, name, and tagline) for the footer. */
  lockup?: boolean;
};

export function Logo({
  className = "",
  showWordmark = true,
  lockup = false,
}: LogoProps) {
  if (lockup) {
    return (
      <Link href="/" className={`inline-flex ${className}`} aria-label="Kevintrolix home">
        <Image
          src="/logo.png"
          alt="Kevintrolix — Web3, Blockchain, AI"
          width={580}
          height={546}
          className="h-28 w-auto sm:h-32"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="Kevintrolix home"
    >
      <Image
        src="/logo-mark.png"
        alt=""
        width={390}
        height={408}
        priority
        className="h-9 w-9 object-contain transition duration-500 group-hover:brightness-125"
      />
      {showWordmark ? (
        <span className="font-display text-[1.15rem] font-semibold tracking-[-0.03em] text-foreground">
          Kevin<span className="text-accent">trolix</span>
        </span>
      ) : null}
    </Link>
  );
}
