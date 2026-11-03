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
  if (github.length < 3) return { ok: false, error: "Add your GitHub profile." };

  const message = [
    `Experience: ${level}`,
    `Employment: ${employment}`,
    `Location: ${location}`,
    `GitHub: ${github}`,
    portfolio ? `Portfolio: ${portfolio}` : "Portfolio: —",
  ].join("\n");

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

function transporter(port: number, user: string, pass: string) {
  const host = setting("SMTP_HOST") || "smtp.hostinger.com";
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
    tls: { servername: host },
  });
}

export async function sendToInbox(message: InboxMessage) {
  const pass = setting("SMTP_PASS") || setting("SMTP_PASSWORD");
  const user = setting("SMTP_USER") || COMPANY_EMAIL;
  if (!pass) throw new InboxDeliveryError("missing");

  const fromAddress = setting("MAIL_FROM") || user;
  const to = setting("MAIL_TO") || COMPANY_EMAIL;
  const configuredPort = Number(setting("SMTP_PORT") || 465);
  const firstPort = configuredPort === 587 || configuredPort === 465 ? configuredPort : 465;
  const ports = firstPort === 587 ? [587, 465] : [465, 587];
  const subject =
    message.kind === "apply"
      ? `Application: ${message.role} — ${message.name}`
      : `Contact: ${message.name}${message.company ? ` (${message.company})` : ""}`;

  const lines = [
    message.kind === "apply" ? `Role: ${message.role}` : `Company: ${message.company || "—"}`,
    `Name: ${message.name}`,
    `Email: ${message.email}`,
    "",
    message.message,
  ];

  let lastError: unknown;
  for (const port of ports) {
    try {
      await transporter(port, user, pass).sendMail({
        from: { name: "Kevintrolix website", address: fromAddress },
        to,
        replyTo: { name: message.name, address: message.email },
        subject,
        text: lines.join("\n"),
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
