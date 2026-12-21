import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import nodemailer from "nodemailer";
import { roles } from "@/data/roles";
import { COMPANY_EMAIL } from "@/lib/company";

export { COMPANY_EMAIL };

const openRoleTitles = new Set(roles.map((role) => role.title));

export type InboxKind = "contact" | "apply";

export type InboxMessage = {
  kind: InboxKind;
  name: string;
  email: string;
  message: string;
  company?: string;
  role?: string;
  level?: string;
  employment?: string;
  location?: string;
  github?: string;
  portfolio?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function oneLine(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n\0]+/g, " ").trim().slice(0, max);
}

function messageText(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\0/g, "").trim().slice(0, max);
}

export function readInboxMessage(
  input: unknown,
): { ok: true; message: InboxMessage } | { ok: true; ignored: true } | { ok: false; error: string } {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "That message could not be read." };
  }

  const body = input as Record<string, unknown>;
  if (oneLine(body.company_website, 200)) {
    return { ok: true, ignored: true };
  }

  const kind = body.kind === "apply" ? "apply" : body.kind === "contact" ? "contact" : null;
  if (!kind) return { ok: false, error: "Choose contact or an open role." };

  const name = oneLine(body.name, 120);
  const email = oneLine(body.email, 160).toLowerCase();
  const company = oneLine(body.company, 160);
  const role = oneLine(body.role, 120);

  if (name.length < 2) return { ok: false, error: "Add your name." };
  if (!EMAIL.test(email)) return { ok: false, error: "Add a valid email address." };

  if (kind === "contact") {
    const message = messageText(body.message, 4000);
    if (message.length < 8) return { ok: false, error: "Add a short message." };
    return {
      ok: true,
      message: { kind, name, email, message, company: company || undefined },
    };
  }

  if (!openRoleTitles.has(role)) {
    return { ok: false, error: "That role is not open." };
  }

  const opening = roles.find((item) => item.title === role);
  const level = oneLine(body.level, 40);
  const employment = oneLine(body.employment, 40);
  const location = oneLine(body.location, 160);
  const github = oneLine(body.github, 300);
  const portfolio = oneLine(body.portfolio, 500);
  const employmentOptions = opening?.partTime
    ? ["Full-time", "Part-time", "Open to both"]
    : ["Full-time"];

  if (!opening?.levels.includes(level as (typeof opening.levels)[number])) {
    return { ok: false, error: "Choose your experience level." };
  }
  if (!employmentOptions.includes(employment)) {
    return { ok: false, error: "Choose full-time or part-time." };
  }
  if (location.length < 2) return { ok: false, error: "Add your current location." };
  if (opening?.requiresGithub && github.length < 3) {
    return { ok: false, error: "Add your GitHub profile." };
  }

  const message = [
    `Experience: ${level}`,
    `Employment: ${employment}`,
    `Location: ${location}`,
    opening?.requiresGithub ? `GitHub: ${github}` : null,
    portfolio ? `CV/portfolio: ${portfolio}` : "CV/portfolio: —",
  ]
    .filter(Boolean)
    .join("\n");

  return {
    ok: true,
    message: {
      kind,
      name,
      email,
      message,
      role,
      level,
      employment,
      location,
      github,
      portfolio: portfolio || undefined,
    },
  };
}

function setting(name: string) {
  const raw = process.env[name];
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export type DeliveryFailure = "missing" | "auth" | "unreachable" | "rejected";

export class InboxDeliveryError extends Error {
  readonly reason: DeliveryFailure;

  constructor(reason: DeliveryFailure) {
    super(reason);
    this.reason = reason;
  }
}

function classifyDeliveryError(error: unknown): Exclude<DeliveryFailure, "missing"> {
  const failure = error as { code?: string; responseCode?: number };
  const code = failure.code || "";
  const response = failure.responseCode || 0;
  if (code === "EAUTH" || response === 535 || response === 534 || response === 530) return "auth";
  if (
    code === "ETIMEDOUT" ||
    code === "ESOCKET" ||
    code === "ECONNECTION" ||
    code === "ECONNREFUSED" ||
    code === "ECONNRESET" ||
    code === "ENOTFOUND" ||
    code === "EDNS" ||
    code === "ETLS"
  ) {
    return "unreachable";
  }
  return "rejected";
}

function isUnusableSmtpAddress(address: string) {
  if (address === "127.0.0.1" || address === "::1" || address === "0.0.0.0") return true;
  if (address.startsWith("10.") || address.startsWith("192.168.") || address.startsWith("169.254.")) {
    return true;
  }
  const matched = /^172\.(\d+)\./.exec(address);
  if (!matched) return false;
  const second = Number(matched[1]);
  return second >= 16 && second <= 31;
}

async function publicSmtpAddress(host: string) {
  const endpoints = [
    `https://dns.google/resolve?name=${encodeURIComponent(host)}&type=A`,
    `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=A`,
  ];

  for (const url of endpoints) {
    try {
      const response = await fetch(url, {
        headers: { Accept: "application/dns-json" },
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) continue;
      const data = (await response.json()) as {
        Answer?: Array<{ type?: number; data?: string }>;
      };
      const record = data.Answer?.find(
        (item) => item.type === 1 && item.data && !isUnusableSmtpAddress(item.data),
      );
      if (record?.data) return record.data;
    } catch {
      // Try the next public resolver.
    }
  }

  return "";
}

async function smtpTarget(host: string) {
  if (isIP(host)) return { connectHost: host, servername: host };

  try {
    const resolved = await lookup(host, { family: 4 });
    if (resolved.address && !isUnusableSmtpAddress(resolved.address)) {
      return { connectHost: resolved.address, servername: host };
    }
  } catch {
    // Fall through to public DNS when the local resolver fails.
  }

  const publicAddress = await publicSmtpAddress(host);
  if (publicAddress) return { connectHost: publicAddress, servername: host };
  return { connectHost: host, servername: host };
}

function transporter(
  port: number,
  user: string,
  pass: string,
  connectHost: string,
  servername: string,
) {
  return nodemailer.createTransport({
    host: connectHost,
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
    tls: { servername },
  });
}

function inboxMail(message: InboxMessage) {
  const user = setting("SMTP_USER") || COMPANY_EMAIL;
  const fromAddress = setting("MAIL_FROM") || user;
  const to = setting("MAIL_TO") || COMPANY_EMAIL;
  const subject =
    message.kind === "apply"
      ? `Application: ${message.role} — ${message.name}`
      : `Contact: ${message.name}${message.company ? ` (${message.company})` : ""}`;
  const text = [
    message.kind === "apply" ? `Role: ${message.role}` : `Company: ${message.company || "—"}`,
    `Name: ${message.name}`,
    `Email: ${message.email}`,
    "",
    message.message,
  ].join("\n");

  return { user, fromAddress, to, subject, text };
}

async function sendWithResend(
  apiKey: string,
  mail: ReturnType<typeof inboxMail>,
  replyTo: InboxMessage,
) {
  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Kadofa Technologies website <${mail.fromAddress}>`,
        to: [mail.to],
        reply_to: replyTo.email,
        subject: mail.subject,
        text: mail.text,
      }),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new InboxDeliveryError("unreachable");
  }

  if (response.ok) return;
  if (response.status === 401 || response.status === 403) {
    throw new InboxDeliveryError("auth");
  }
  throw new InboxDeliveryError("rejected");
}

async function sendWithSmtp(
  mail: ReturnType<typeof inboxMail>,
  replyTo: InboxMessage,
) {
  const pass = setting("SMTP_PASS") || setting("SMTP_PASSWORD");
  if (!pass) throw new InboxDeliveryError("missing");

  const host = setting("SMTP_HOST") || "smtp.gmail.com";
  const target = await smtpTarget(host);
  const configuredPort = Number(setting("SMTP_PORT") || 465);
  const firstPort = configuredPort === 587 || configuredPort === 465 ? configuredPort : 465;
  const ports = firstPort === 587 ? [587, 465] : [465, 587];

  let lastError: unknown;
  for (const port of ports) {
    try {
      await transporter(port, mail.user, pass, target.connectHost, target.servername).sendMail({
        from: { name: "Kadofa Technologies website", address: mail.fromAddress },
        to: mail.to,
        replyTo: { name: replyTo.name, address: replyTo.email },
        subject: mail.subject,
        text: mail.text,
      });
      return;
    } catch (error) {
      lastError = error;
      const reason = classifyDeliveryError(error);
      if (reason !== "unreachable") throw new InboxDeliveryError(reason);
    }
  }

  console.error(
    "Inbox delivery failed",
    lastError instanceof Error ? lastError.message : lastError,
  );
  throw new InboxDeliveryError(classifyDeliveryError(lastError));
}

export async function sendToInbox(message: InboxMessage) {
  const mail = inboxMail(message);
  const resendKey = setting("RESEND_API_KEY");
  if (resendKey) {
    await sendWithResend(resendKey, mail, message);
    return;
  }

  await sendWithSmtp(mail, message);
}
