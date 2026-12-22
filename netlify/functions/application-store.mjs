import { getStore } from "@netlify/blobs";

const STORE_NAME = "kadofa-applications";
const ROWS_KEY = "rows.json";

function requestKey(request) {
  const header = String(request.headers.get("x-applications-key") || "").trim();
  if (header) return header;
  return String(new URL(request.url).searchParams.get("key") || "").trim();
}

function authorized(request) {
  const expected = String(process.env.APPLICATIONS_VIEW_KEY || "").trim();
  const given = requestKey(request);
  return Boolean(expected) && expected === given;
}

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function csvCell(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

async function readRows(store) {
  const value = await store.get(ROWS_KEY, { type: "json" });
  return Array.isArray(value) ? value : [];
}

function applicationsOnly(rows) {
  return rows
    .filter((item) => item && typeof item === "object" && item.kind === "apply")
    .sort((left, right) => String(right.receivedAt || "").localeCompare(String(left.receivedAt || "")));
}

function csvResponse(rows) {
  const header = [
    "Received",
    "Role",
    "Full Name",
    "Email Address",
    "Experience Level",
    "Employment preference",
    "Current Location",
    "GitHub Profile",
    "CV/portfolio",
  ];
  const body = applicationsOnly(rows).map((application) =>
    [
      application.receivedAt,
      application.role || "",
      application.name || "",
      application.email || "",
      application.level || "",
      application.employment || "",
      application.location || "",
      application.github || "",
      application.portfolio || "",
    ]
      .map(csvCell)
      .join(","),
  );

  return new Response([header.map(csvCell).join(","), ...body].join("\n"), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="kadofa-applications.csv"',
      "cache-control": "no-store",
    },
  });
}

const handler = async (request) => {
  if (!authorized(request)) {
    return json({ error: "Not allowed." }, 401);
  }

  const store = getStore(STORE_NAME);

  if (request.method === "GET") {
    const rows = await readRows(store);
    if (new URL(request.url).searchParams.get("format") === "csv") {
      return csvResponse(rows);
    }
    return json({ rows: applicationsOnly(rows) });
  }

  if (request.method === "POST") {
    const record = await request.json();
    if (!record || typeof record !== "object") {
      return json({ error: "Invalid application." }, 400);
    }
    const rows = await readRows(store);
    rows.unshift(record);
    await store.setJSON(ROWS_KEY, rows);
    return json({ ok: true });
  }

  return json({ error: "Method not allowed." }, 405);
};

export default handler;
