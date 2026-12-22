import type { Metadata } from "next";
import { ApplicationsSheet } from "@/components/ApplicationsSheet";
import { canViewApplications } from "@/lib/applications-auth";
import { listApplications } from "@/lib/inbox-store";
import { COMPANY_NAME } from "@/lib/company";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Applications · ${COMPANY_NAME}`,
  robots: { index: false, follow: false },
};

function formatReceived(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default async function ApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const { key = "" } = await searchParams;
  const allowed = canViewApplications(key);

  if (!allowed) {
    return (
      <div className="pb-24 pt-28 sm:pt-32">
        <div className="mx-auto max-w-lg px-5 sm:px-8">
          <p className="text-sm uppercase tracking-[0.18em] text-copper">Private</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em]">
            Applications
          </h1>
          <p className="mt-4 text-muted">
            Enter the access key to open the applications sheet.
          </p>
          <form method="get" className="mt-8 space-y-4">
            <label className="block space-y-2 text-sm">
              <span className="text-muted">Access key</span>
              <input
                name="key"
                type="password"
                autoComplete="off"
                className="w-full rounded-md border border-line bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-copper/60"
              />
            </label>
            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-bold text-white transition hover:bg-accent-strong"
            >
              Open sheet
            </button>
          </form>
          {key ? (
            <p className="mt-4 text-sm font-bold text-[#9b3a2f]" role="alert">
              That access key is not valid.
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  if (process.env.NODE_ENV === "production") {
    return (
      <div className="pb-24 pt-28 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm uppercase tracking-[0.18em] text-copper">Private</p>
          <ApplicationsSheet accessKey={key} />
        </div>
      </div>
    );
  }

  let applications: Awaited<ReturnType<typeof listApplications>> = [];
  let loadError = "";
  try {
    applications = await listApplications();
  } catch {
    loadError = "Applications could not be loaded right now.";
  }
  const csvHref = `/api/applications?key=${encodeURIComponent(key)}`;

  return (
    <div className="pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-sm uppercase tracking-[0.18em] text-copper">Private</p>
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

        {loadError ? (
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
      </div>
    </div>
  );
}
