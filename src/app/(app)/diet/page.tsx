import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { dietPlans, mealTicks, userDiet, weightLogs } from "@/db/schema";
import { weeklyChange } from "@/domain/weight";
import { toFa } from "@/lib/fa";
import { requireUser } from "@/server/auth";
import { WeightCard } from "./weight/WeightCard";

/** «رژیم غذایی من»: today's meals and how many of them are ticked. */
export default async function DietPage() {
  const user = await requireUser();
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Tehran" });

  const [plan] = await db
    .select({ title: dietPlans.title, meals: dietPlans.meals })
    .from(userDiet)
    .innerJoin(dietPlans, eq(dietPlans.id, userDiet.planId))
    .where(eq(userDiet.userId, user.id));
  if (!plan) return <p className="p-4 text-muted">هنوز رژیم غذایی ندارید.</p>;

  const ticks = await db
    .select({ meal: mealTicks.meal })
    .from(mealTicks)
    .where(and(eq(mealTicks.userId, user.id), eq(mealTicks.day, today)));

  const logs = await db
    .select({ kg: weightLogs.kg })
    .from(weightLogs)
    .where(eq(weightLogs.userId, user.id))
    .orderBy(desc(weightLogs.loggedAt))
    .limit(2);
  const lastKg = logs[0]?.kg ?? null;
  const change = lastKg === null ? null : weeklyChange(logs[1]?.kg ?? null, lastKg);

  return (
    <main className="flex flex-col gap-4 bg-bg p-4">
      <h1 className="text-xl font-bold text-ink">رژیم غذایی من</h1>
      <section className="rounded-2xl bg-surface p-4">
        <h2 className="font-bold text-ink">وضعیت امروز</h2>
        <p className="mt-2 text-start text-muted">
          {toFa(ticks.length)} از {toFa(plan.meals.length)} وعده ثبت شده
        </p>
      </section>
      <WeightCard lastKg={lastKg} change={change} />
    </main>
  );
}
