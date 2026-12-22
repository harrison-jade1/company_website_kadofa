import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { getStore } from "@netlify/blobs";
import type { InboxMessage } from "@/lib/mail";

export type StoredInboxMessage = InboxMessage & {
  receivedAt: string;
};

const STORE_NAME = "kadofa-applications";
const ROWS_KEY = "rows.json";

function inboxFile() {
  return path.join(process.cwd(), "data", "inbox-messages.jsonl");
}

function isLocalPreview() {
  return process.env.NODE_ENV !== "production";
}

function applicationsStore() {
  const siteID = process.env.NETLIFY_SITE_ID || process.env.SITE_ID;
  const token =
    process.env.NETLIFY_BLOBS_TOKEN ||
    process.env.NETLIFY_API_TOKEN ||
    process.env.NETLIFY_AUTH_TOKEN;

  if (siteID && token) {
    return getStore({ name: STORE_NAME, siteID, token });
  }

  return getStore(STORE_NAME);
}

function functionStoreUrl() {
  const base =
    process.env.URL ||
    process.env.DEPLOY_PRIME_URL ||
    process.env.DEPLOY_URL ||
    "https://kadofa.com";
  return `${base.replace(/\/$/, "")}/.netlify/functions/application-store`;
}

function storeHeaders() {
  return {
    "content-type": "application/json",
    "x-applications-key": String(process.env.APPLICATIONS_VIEW_KEY || "").trim(),
  };
}

async function persistToFile(record: StoredInboxMessage) {
  const dir = path.join(process.cwd(), "data");
  await mkdir(dir, { recursive: true });
  await appendFile(inboxFile(), `${JSON.stringify(record)}\n`, "utf8");
}

async function listFromFile(): Promise<StoredInboxMessage[]> {
  try {
    const raw = await readFile(inboxFile(), "utf8");
    return raw
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => JSON.parse(line) as StoredInboxMessage)
      .reverse();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

function asRecords(value: unknown): StoredInboxMessage[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is StoredInboxMessage =>
      Boolean(item) && typeof item === "object",
  );
}

async function persistToBlobs(record: StoredInboxMessage) {
  const store = applicationsStore();
  const rows = asRecords(await store.get(ROWS_KEY, { type: "json" }));
  rows.unshift(record);
  await store.setJSON(ROWS_KEY, rows);
}

async function listFromBlobs(): Promise<StoredInboxMessage[]> {
  const store = applicationsStore();
  return asRecords(await store.get(ROWS_KEY, { type: "json" })).sort(
    (left, right) => right.receivedAt.localeCompare(left.receivedAt),
  );
}

async function persistViaFunction(record: StoredInboxMessage) {
  const response = await fetch(functionStoreUrl(), {
    method: "POST",
    headers: storeHeaders(),
    body: JSON.stringify(record),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    throw new Error(`Application store function failed (${response.status}).`);
  }
}

async function listViaFunction(): Promise<StoredInboxMessage[]> {
  const response = await fetch(functionStoreUrl(), {
    method: "GET",
    headers: storeHeaders(),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    throw new Error(`Application store function failed (${response.status}).`);
  }
  const payload = (await response.json()) as { rows?: unknown };
  return asRecords(payload.rows).sort((left, right) =>
    right.receivedAt.localeCompare(left.receivedAt),
  );
}

async function persistDurably(record: StoredInboxMessage) {
  try {
    await persistToBlobs(record);
  } catch (blobError) {
    try {
      await persistViaFunction(record);
    } catch (functionError) {
      const blobMessage =
        blobError instanceof Error ? blobError.message : String(blobError);
      const functionMessage =
        functionError instanceof Error
          ? functionError.message
          : String(functionError);
      throw new Error(`${blobMessage}; ${functionMessage}`);
    }
  }
}

async function listDurably(): Promise<StoredInboxMessage[]> {
  try {
    return await listFromBlobs();
  } catch {
    return listViaFunction();
  }
}

export async function persistInboxMessage(message: InboxMessage) {
  const record: StoredInboxMessage = {
    receivedAt: new Date().toISOString(),
    ...message,
  };

  if (isLocalPreview()) {
    await persistToFile(record);
    return;
  }

  await persistDurably(record);
}

export async function listInboxMessages(): Promise<StoredInboxMessage[]> {
  if (isLocalPreview()) {
    return listFromFile();
  }
  return listDurably();
}

export async function listApplications() {
  const messages = await listInboxMessages();
  return messages.filter((message) => message.kind === "apply");
}
