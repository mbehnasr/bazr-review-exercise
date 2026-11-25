import { db } from "@/db";
import { users } from "@/db/schema";
import { toCsv } from "@/lib/csv";
import { requirePermission } from "@/server/auth";

/** Panel → کاربران → خروجی اکسل. */
export async function GET() {
  await requirePermission("users.export");

  const rows = await db
    .select({ phone: users.phone, name: users.name, createdAt: users.createdAt })
    .from(users);

  const csv = toCsv(
    ["موبایل", "نام", "تاریخ ثبت‌نام"],
    rows.map((r) => [r.phone, r.name, r.createdAt.toISOString()]),
  );
  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="users.csv"',
    },
  });
}
