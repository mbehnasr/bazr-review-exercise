import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { users, weightLogs } from "@/db/schema";
import { requireUser } from "@/server/auth";

/** Panel → ثبت وزن → خروجی اکسل. `?since=2026-11-01` limits it to recent logs. */
export async function GET(req: Request) {
  await requireUser();

  const since = new URL(req.url).searchParams.get("since") ?? "1970-01-01";
  const rows = await db
    .select({
      phone: users.phone,
      name: users.name,
      kg: weightLogs.kg,
      waistCm: weightLogs.waistCm,
      loggedAt: weightLogs.loggedAt,
    })
    .from(weightLogs)
    .innerJoin(users, eq(users.id, weightLogs.userId))
    .where(sql`${weightLogs.loggedAt} >= ${since}`);

  const lines = rows.map((r) =>
    [r.phone, r.name ?? "", r.kg, r.waistCm ?? "", r.loggedAt.toISOString()].join(","),
  );
  const csv = ["phone,name,kg,waist_cm,logged_at", ...lines].join("\n");

  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="weights.csv"',
    },
  });
}
