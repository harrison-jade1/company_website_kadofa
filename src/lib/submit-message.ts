import { COMPANY_EMAIL } from "@/lib/company";

const fallback = `Couldn't send right now. Email ${COMPANY_EMAIL} directly.`;

function inboxEndpoint() {
  if (typeof window === "undefined") return "/api/messages";
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1") return "/api/messages";
  return "/.netlify/functions/inbox";
}

export async function submitMessage(payload: Record<string, string>) {
  try {
    const response = await fetch(inboxEndpoint(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    if (response.ok) return null;
    const data = (await response.json().catch(() => null)) as { error?: string } | null;
    return data?.error || fallback;
  } catch {
    return fallback;
  }
}
