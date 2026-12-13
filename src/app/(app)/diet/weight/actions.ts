"use server";

import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { weightLogs } from "@/db/schema";
import { canLogThisWeek } from "@/domain/weight";
import { requireUser } from "@/server/auth";

export type WeightState = { ok?: boolean; error?: string };

const input = z.object({
  kg: z.number().positive(),
  waistCm: z.number().positive().optional(),
});

/** «ثبت وزن»: one log per week, waist optional. */
export async function logWeight(_prev: WeightState, form: FormData): Promise<WeightState> {
  const user = await requireUser();

  const waist = form.get("waistCm");
  const parsed = input.safeParse({
    kg: Number(form.get("kg")),
    waistCm: waist ? Number(waist) : undefined,
  });
  if (!parsed.success) return { error: "عدد واردشده درست نیست." };

  const [last] = await db
    .select({ loggedAt: weightLogs.loggedAt })
    .from(weightLogs)
    .where(eq(weightLogs.userId, user.id))
    .orderBy(desc(weightLogs.loggedAt))
    .limit(1);
  if (!canLogThisWeek(last?.loggedAt ?? null, new Date())) {
    return { error: "وزن این هفته را قبلاً ثبت کرده‌اید." };
  }

  await db.insert(weightLogs).values({
    userId: user.id,
    kg: parsed.data.kg,
    waistCm: parsed.data.waistCm,
  });
  revalidatePath("/diet");
  return { ok: true };
}
