import { getStore } from "@netlify/blobs";

const STORE_NAME = "kadofa-applications";
const ROWS_KEY = "rows.json";

function authorized(request) {
  const expected = String(process.env.APPLICATIONS_VIEW_KEY || "").trim();
  const given = String(request.headers.get("x-applications-key") || "").trim();
  return Boolean(expected) && expected === given;
}

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json" },
  });
}

async function readRows(store) {
  const value = await store.get(ROWS_KEY, { type: "json" });
  return Array.isArray(value) ? value : [];
}

export default async (request) => {
  if (!authorized(request)) {
    return json({ error: "Not allowed." }, 401);
  }

  const store = getStore(STORE_NAME);

  if (request.method === "GET") {
    return json({ rows: await readRows(store) });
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
