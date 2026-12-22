"use client";

import { useEffect, useState } from "react";

type ApplicationRow = {
  receivedAt: string;
  role?: string;
  name: string;
  email: string;
  level?: string;
  employment?: string;
  location?: string;
  github?: string;
  portfolio?: string;
};

function formatReceived(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function storeUrl(key: string, format?: "csv") {
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1") {
    return `/api/applications?key=${encodeURIComponent(key)}`;
  }
  const params = new URLSearchParams({ key });
  if (format) params.set("format", format);
  return `/.netlify/functions/application-store?${params.toString()}`;
}

export function ApplicationsSheet({ accessKey }: { accessKey: string }) {
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [loadError, setLoadError] = useState("");
  const [loading, setLoading] = useState(true);
  const csvHref = storeUrl(accessKey, "csv");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch(storeUrl(accessKey), {
          headers: {
            Accept: "application/json",
            "x-applications-key": accessKey,
          },
          cache: "no-store",
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok) throw new Error("load failed");
        const payload = (await response.json()) as { rows?: ApplicationRow[] } | ApplicationRow[];
        const rows = Array.isArray(payload) ? payload : payload.rows || [];
        if (!cancelled) setApplications(rows);
      } catch {
        if (!cancelled) setLoadError("Applications could not be loaded right now.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [accessKey]);

  return (
    <>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Applications
          </h1>
          <p className="mt-3 max-w-2xl text-muted">
            Each submitted opportunity form is added here as a new row.
          </p>
        </div>
        <a
          href={csvHref}
          className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-bold text-white transition hover:bg-accent-strong"
        >
          Download CSV
        </a>
      </div>

      {loading ? (
        <p className="mt-10 rounded-2xl border border-line bg-surface px-5 py-8 text-muted">
          Loading applications…
        </p>
      ) : loadError ? (
        <p className="mt-10 rounded-2xl border border-line bg-surface px-5 py-8 text-muted">
          {loadError}
        </p>
      ) : applications.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-line bg-surface px-5 py-8 text-muted">
          No applications yet.
        </p>
      ) : (
        <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line bg-surface-elevated text-xs uppercase tracking-[0.12em] text-muted">
              <tr>
                <th className="px-4 py-3 font-bold">Received</th>
                <th className="px-4 py-3 font-bold">Role</th>
                <th className="px-4 py-3 font-bold">Full name</th>
                <th className="px-4 py-3 font-bold">Email</th>
                <th className="px-4 py-3 font-bold">Level</th>
                <th className="px-4 py-3 font-bold">Employment</th>
                <th className="px-4 py-3 font-bold">Location</th>
                <th className="px-4 py-3 font-bold">GitHub</th>
                <th className="px-4 py-3 font-bold">CV/portfolio</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((application) => (
                <tr
                  key={`${application.receivedAt}-${application.email}-${application.role}`}
                  className="border-b border-line last:border-b-0"
                >
                  <td className="whitespace-nowrap px-4 py-3">
                    {formatReceived(application.receivedAt)}
                  </td>
                  <td className="px-4 py-3">{application.role}</td>
                  <td className="px-4 py-3">{application.name}</td>
                  <td className="px-4 py-3">{application.email}</td>
                  <td className="px-4 py-3">{application.level}</td>
                  <td className="px-4 py-3">{application.employment}</td>
                  <td className="px-4 py-3">{application.location}</td>
                  <td className="px-4 py-3">{application.github || "—"}</td>
                  <td className="px-4 py-3">{application.portfolio || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
