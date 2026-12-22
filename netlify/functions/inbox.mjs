import { getStore } from "@netlify/blobs";

const STORE_NAME = "kadofa-applications";
const ROWS_KEY = "rows.json";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

const roles = {
  "Solidity / EVM Smart Contract Engineer": {
    levels: ["Junior", "Mid-level", "Senior"],
    partTime: true,
    requiresGithub: true,
  },
  "Web3 Frontend Engineer": {
    levels: ["Junior", "Mid-level", "Senior"],
    partTime: true,
    requiresGithub: true,
  },
  "Rust / Solana Smart Contract Engineer": {
    levels: ["Junior", "Mid-level", "Senior"],
    partTime: true,
    requiresGithub: true,
  },
  "Full-Stack Web3 Engineer": {
    levels: ["Junior", "Mid-level", "Senior"],
    partTime: true,
    requiresGithub: true,
  },
  "Product Designer": {
    levels: ["Junior", "Mid-level", "Senior"],
    partTime: false,
    requiresGithub: false,
  },
  "Head of Engineering": {
    levels: ["Mid-level", "Senior"],
    partTime: false,
    requiresGithub: true,
  },
  "Web3 Project Manager": {
    levels: ["Junior", "Mid-level", "Senior"],
    partTime: true,
    requiresGithub: true,
  },
  "Backend Engineer": {
    levels: ["Junior", "Mid-level", "Senior"],
    partTime: true,
    requiresGithub: true,
  },
  "Data Engineer": {
    levels: ["Junior", "Mid-level", "Senior"],
    partTime: true,
    requiresGithub: true,
  },
};

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function oneLine(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n\0]+/g, " ").trim().slice(0, max);
}

function messageText(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/\0/g, "").trim().slice(0, max);
}

function clientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-nf-client-connection-ip") || "unknown";
}

function limited(ip) {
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

function readInboxMessage(input) {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "That message could not be read." };
  }

  if (oneLine(input.company_website, 200)) {
    return { ok: true, ignored: true };
  }

  const kind = input.kind === "apply" ? "apply" : input.kind === "contact" ? "contact" : null;
  if (!kind) return { ok: false, error: "Choose contact or an open role." };

  const name = oneLine(input.name, 120);
  const email = oneLine(input.email, 160).toLowerCase();
  const company = oneLine(input.company, 160);
  const role = oneLine(input.role, 120);

  if (name.length < 2) return { ok: false, error: "Add your name." };
  if (!EMAIL.test(email)) return { ok: false, error: "Add a valid email address." };

  if (kind === "contact") {
    const message = messageText(input.message, 4000);
    if (message.length < 8) return { ok: false, error: "Add a short message." };
    return {
      ok: true,
      message: { kind, name, email, message, company: company || undefined },
    };
  }

  const opening = roles[role];
  if (!opening) return { ok: false, error: "That role is not open." };

  const level = oneLine(input.level, 40);
  const employment = oneLine(input.employment, 40);
  const location = oneLine(input.location, 160);
  const github = oneLine(input.github, 300);
  const portfolio = oneLine(input.portfolio, 500);
  const employmentOptions = opening.partTime
    ? ["Full-time", "Part-time", "Open to both"]
    : ["Full-time"];

  if (!opening.levels.includes(level)) {
    return { ok: false, error: "Choose your experience level." };
  }
  if (!employmentOptions.includes(employment)) {
    return { ok: false, error: "Choose full-time or part-time." };
  }
  if (location.length < 2) return { ok: false, error: "Add your current location." };
  if (opening.requiresGithub && github.length < 3) {
    return { ok: false, error: "Add your GitHub profile." };
  }

  const message = [
    `Experience: ${level}`,
    `Employment: ${employment}`,
    `Location: ${location}`,
    opening.requiresGithub ? `GitHub: ${github}` : null,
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

async function persist(record) {
  const store = getStore(STORE_NAME);
  const value = await store.get(ROWS_KEY, { type: "json" });
  const rows = Array.isArray(value) ? value : [];
  rows.unshift(record);
  await store.setJSON(ROWS_KEY, rows);
}

const handler = async (request) => {
  if (request.method !== "POST") {
    return json({ error: "Method not allowed." }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "That message could not be read." }, 400);
  }

  const parsed = readInboxMessage(body);
  if (!parsed.ok) return json({ error: parsed.error }, 400);
  if (parsed.ignored) return json({ ok: true });

  if (limited(clientIp(request))) {
    return json({ error: "Please wait a few minutes and try again." }, 429);
  }

  try {
    await persist({
      receivedAt: new Date().toISOString(),
      ...parsed.message,
    });
  } catch (error) {
    console.error("Inbox persist failed", error instanceof Error ? error.message : error);
    return json(
      { error: "Couldn't save that application. Email info@kadofa.com directly." },
      500,
    );
  }

  return json({ ok: true });
};

export default handler;
