import { COMPANY_EMAIL } from "@/lib/company";

const fallback = `Couldn't send right now. Email ${COMPANY_EMAIL} directly.`;

export async function submitMessage(payload: Record<string, string>) {
  try {
    const response = await fetch("/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (response.ok) return null;
    const data = (await response.json().catch(() => null)) as { error?: string } | null;
    return data?.error || fallback;
  } catch {
    return fallback;
  }
}
