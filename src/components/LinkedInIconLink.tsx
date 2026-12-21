export function LinkedInIconLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="inline-grid h-8 w-8 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-[3px] shadow-[0_6px_16px_rgba(12,28,60,0.14)] transition hover:brightness-105"
    >
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden>
        <rect width="24" height="24" rx="2" fill="#0c1c3c" />
        <path
          fill="#fdf8ee"
          d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"
        />
      </svg>
    </a>
  );
}
