import { COMPANY_EMAIL } from "@/lib/company";
import { persistInboxMessage } from "@/lib/inbox-store";
import { InboxDeliveryError, readInboxMessage, sendToInbox } from "@/lib/mail";

export const runtime = "nodejs";
export const maxDuration = 10;

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return "local";
}

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "That message could not be read." }, { status: 400 });
  }

  const parsed = readInboxMessage(body);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }
  if ("ignored" in parsed) {
    return Response.json({ ok: true });
  }

  if (limited(clientIp(request))) {
    return Response.json(
      { error: "Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  try {
    await persistInboxMessage(parsed.message);
  } catch (error) {
    console.error(
      "Inbox persist failed",
      error instanceof Error ? error.message : error,
    );
    return Response.json(
      { error: `Couldn't save that application. Email ${COMPANY_EMAIL} directly.` },
      { status: 500 },
    );
  }

  if (parsed.message.kind !== "apply") {
    try {
      await sendToInbox(parsed.message);
    } catch (error) {
      const reason = error instanceof InboxDeliveryError ? error.reason : "rejected";
      console.error("Inbox delivery failed", reason);
      const errorText =
        reason === "auth"
          ? `Mail login failed. Email ${COMPANY_EMAIL} directly.`
          : reason === "missing"
            ? `Mail is not configured. Email ${COMPANY_EMAIL} directly.`
            : reason === "unreachable"
              ? `Couldn't reach the mail server. Email ${COMPANY_EMAIL} directly.`
              : `Couldn't send right now. Email ${COMPANY_EMAIL} directly.`;
      return Response.json(
        {
          error: errorText,
          reason,
        },
        { status: 502 },
      );
    }
  }

  return Response.json({ ok: true });
}
