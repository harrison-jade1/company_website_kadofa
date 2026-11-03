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

function transporter() {
  const pass = process.env.SMTP_PASS?.trim();
  if (!pass) return null;

  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER || COMPANY_EMAIL,
      pass,
    },
  });
}

export async function sendToInbox(message: InboxMessage) {
  const mailer = transporter();
  if (!mailer) {
    throw new Error("SMTP_PASS is not set");
  }

  const fromAddress = process.env.MAIL_FROM || process.env.SMTP_USER || COMPANY_EMAIL;
  const to = process.env.MAIL_TO || COMPANY_EMAIL;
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

  await mailer.sendMail({
    from: { name: "Kevintrolix website", address: fromAddress },
    to,
    replyTo: { name: message.name, address: message.email },
    subject,
    text: lines.join("\n"),
  });
}
