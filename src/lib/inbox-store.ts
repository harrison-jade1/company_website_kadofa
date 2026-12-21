import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { InboxMessage } from "@/lib/mail";

export type StoredInboxMessage = InboxMessage & {
  receivedAt: string;
};

function inboxFile() {
  return path.join(process.cwd(), "data", "inbox-messages.jsonl");
}

export async function persistInboxMessage(message: InboxMessage) {
  const dir = path.join(process.cwd(), "data");
  await mkdir(dir, { recursive: true });
  const record: StoredInboxMessage = {
    receivedAt: new Date().toISOString(),
    ...message,
  };
  await appendFile(inboxFile(), `${JSON.stringify(record)}\n`, "utf8");
}

export async function listInboxMessages(): Promise<StoredInboxMessage[]> {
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

export async function listApplications() {
  const messages = await listInboxMessages();
  return messages.filter((message) => message.kind === "apply");
}
