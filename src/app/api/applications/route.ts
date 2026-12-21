import { canViewApplications, csvCell } from "@/lib/applications-auth";
import { listApplications } from "@/lib/inbox-store";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const key = new URL(request.url).searchParams.get("key");
  if (!canViewApplications(key)) {
    return Response.json({ error: "Not allowed." }, { status: 401 });
  }

  const applications = await listApplications();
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
  const rows = applications.map((application) =>
    [
      application.receivedAt,
      application.role || "",
      application.name,
      application.email,
      application.level || "",
      application.employment || "",
      application.location || "",
      application.github || "",
      application.portfolio || "",
    ]
      .map(csvCell)
      .join(","),
  );

  return new Response([header.map(csvCell).join(","), ...rows].join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="kadofa-applications.csv"',
      "Cache-Control": "no-store",
    },
  });
}
