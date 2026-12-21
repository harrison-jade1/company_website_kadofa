import { timingSafeEqual } from "node:crypto";

export function applicationsViewKey() {
  const raw = process.env.APPLICATIONS_VIEW_KEY;
  return typeof raw === "string" ? raw.trim() : "";
}

export function canViewApplications(provided: string | null | undefined) {
  const expected = applicationsViewKey();
  const given = typeof provided === "string" ? provided.trim() : "";
  if (!expected || !given) return false;

  const left = Buffer.from(given);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function csvCell(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}
