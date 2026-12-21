"use client";

import { useEffect, useRef, useState } from "react";
import {
  COMPANY_LINKEDIN_URL,
  COMPANY_TELEGRAM_URL,
} from "@/lib/company";

function linkedInHref() {
  return COMPANY_LINKEDIN_URL.trim() || "#";
}

const pendingNetworks = [
  { id: "x", label: "X" },
  { id: "tiktok", label: "TikTok" },
  { id: "facebook", label: "Facebook" },
] as const;

type PendingNetwork = (typeof pendingNetworks)[number]["id"];

const iconButton =
  "grid h-8 w-8 cursor-pointer place-items-center overflow-hidden shadow-[0_6px_16px_rgba(12,28,60,0.14)] transition hover:brightness-105 sm:h-9 sm:w-9";

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden>
      <rect width="24" height="24" rx="2" fill="#0c1c3c" />
      <path
        fill="#fdf8ee"
        d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"
      />
    </svg>
  );
}

function XMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden>
      <path
        fill="currentColor"
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"
      />
    </svg>
  );
}

function TikTokMark() {
  const note =
    "M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.31.02-2.63.07-3.94.07-5.74.03-11.48.05-17.23z";
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
      <path fill="#bd7448" d={note} transform="translate(-0.55 0.35)" />
      <path fill="#17305f" d={note} transform="translate(0.55 -0.25)" />
      <path fill="#fdf8ee" d={note} />
    </svg>
  );
}

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden>
      <circle cx="12" cy="12" r="12" fill="#0c1c3c" />
      <path
        fill="#fdf8ee"
        d="M16.67 15.47 17.2 12h-3.33V9.75c0-.95.46-1.87 1.95-1.87H17.3V4.91S16.02 4.7 14.8 4.7c-2.56 0-4.23 1.55-4.23 4.36V12H7.89v3.47h2.68V24h3.3v-8.53h2.8Z"
      />
    </svg>
  );
}

function UpdatingRobot() {
  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden>
      <rect x="14" y="18" width="36" height="30" rx="10" fill="#0c1c3c" />
      <rect x="20" y="24" width="24" height="14" rx="6" fill="#fdf8ee" />
      <circle cx="27" cy="31" r="2.4" fill="#0c1c3c" />
      <circle cx="37" cy="31" r="2.4" fill="#0c1c3c" />
      <rect x="28" y="41" width="8" height="2.2" rx="1.1" fill="#bd7448" />
      <rect x="29.5" y="10" width="5" height="8" rx="2.5" fill="#bd7448" />
      <circle cx="32" cy="9" r="3" fill="#bd7448" />
      <rect x="8" y="28" width="6" height="10" rx="3" fill="#17305f" />
      <rect x="50" y="28" width="6" height="10" rx="3" fill="#17305f" />
      <rect x="22" y="48" width="7" height="8" rx="2" fill="#17305f" />
      <rect x="35" y="48" width="7" height="8" rx="2" fill="#17305f" />
    </svg>
  );
}

function nearPageEnd() {
  const footer = document.querySelector("footer");
  if (footer) {
    const rect = footer.getBoundingClientRect();
    return rect.top < window.innerHeight - 24;
  }
  const remaining =
    document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
  return remaining < 160;
}

export function ActionCluster() {
  const linkedIn = linkedInHref();
  const [noticeFor, setNoticeFor] = useState<PendingNetwork | null>(null);
  const [visible, setVisible] = useState(false);
  const hideTimer = useRef<number | null>(null);

  const clearHideTimer = () => {
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  const showNotice = (network: PendingNetwork) => {
    clearHideTimer();
    setNoticeFor(network);
    hideTimer.current = window.setTimeout(() => {
      setNoticeFor(null);
      hideTimer.current = null;
    }, 2000);
  };

  useEffect(() => {
    const update = () => {
      const show = nearPageEnd();
      setVisible(show);
      if (!show) {
        clearHideTimer();
        setNoticeFor(null);
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      clearHideTimer();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed right-3 bottom-4 z-50 flex max-w-[calc(100vw-1.5rem)] flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      {noticeFor ? (
        <div
          role="status"
          aria-live="polite"
          className="flex max-w-[min(20rem,calc(100vw-1.5rem))] items-end gap-2"
        >
          <UpdatingRobot />
          <div className="relative rounded-2xl rounded-bl-md border border-line bg-surface px-3 py-2 text-sm leading-snug text-foreground shadow-[0_10px_30px_rgba(12,28,60,0.16)]">
            We are currently updating this page.
          </div>
        </div>
      ) : null}

      <div className="flex flex-row items-center gap-1.5">
        <a
          href={COMPANY_TELEGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className={`${iconButton} rounded-full bg-accent text-background`}
          aria-label="Telegram"
          title="Telegram"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden>
            <path
              d="M20.7 4.4 3.6 11c-1.2.5-1.2 1.1-.2 1.4l4.4 1.4 1.7 5.2c.2.6.1.9.8.9.5 0 .7-.2 1-.5l2.4-2.3 4.6 3.4c.8.5 1.4.2 1.6-.8l3-14.1c.3-1.2-.4-1.7-1.2-1.2Zm-2.3 3.3-8.3 7.5-.3 3.3-1.3-4.1 9.9-6.7Z"
              fill="currentColor"
            />
          </svg>
        </a>
        <a
          href={linkedIn}
          className={`${iconButton} rounded-[3px]`}
          aria-label="LinkedIn"
          title="LinkedIn"
          {...(linkedIn.startsWith("http")
            ? { target: "_blank", rel: "noreferrer" }
            : {})}
        >
          <LinkedInMark />
        </a>
        {pendingNetworks.map((network) => (
          <button
            key={network.id}
            type="button"
            className={`${iconButton} ${
              network.id === "facebook"
                ? "rounded-full"
                : "rounded-[3px] bg-accent text-background"
            }`}
            aria-label={network.label}
            title={network.label}
            onClick={() => showNotice(network.id)}
          >
            {network.id === "x" ? <XMark /> : null}
            {network.id === "tiktok" ? <TikTokMark /> : null}
            {network.id === "facebook" ? <FacebookMark /> : null}
          </button>
        ))}
      </div>
    </div>
  );
}
