"use client";

import { useActionState } from "react";
import { logWeight, type WeightState } from "./actions";

type Props = { lastKg: number | null; change: number | null };

export function WeightCard({ lastKg, change }: Props) {
  const [state, action, pending] = useActionState<WeightState, FormData>(logWeight, {});

  return (
    <section className="rounded-2xl bg-surface p-4">
      <h2 className="font-bold text-ink">وزن‌کشی این هفته</h2>

      {lastKg !== null && (
        <p className="mt-2 text-left text-muted">
          آخرین وزن: {lastKg.toFixed(1)} kg
          {change !== null && (
            <span className={change > 0 ? "ml-2 text-red-500" : "ml-2 text-green-600"}>
              ({change > 0 ? "+" : ""}
              {change})
            </span>
          )}
        </p>
      )}

      <form action={action} className="mt-4 flex flex-col gap-2">
        <input
          name="kg"
          inputMode="decimal"
          placeholder="وزن (کیلوگرم)"
          className="rounded-xl border border-line px-3 py-2"
        />
        <input
          name="waistCm"
          inputMode="decimal"
          placeholder="دور کمر (سانتی‌متر، اختیاری)"
          className="rounded-xl border border-line px-3 py-2"
        />
        <button type="submit" disabled={pending} className="rounded-xl bg-brand px-4 py-2 text-on-brand">
          ثبت
        </button>
      </form>

      {state.error && <p className="mt-2 text-danger">{state.error}</p>}
      {state.ok && <p className="mt-2 text-brand">ثبت شد.</p>}

      <p className="mt-3 text-sm text-muted">
        کاهش نیم کیلو در هفته سالم‌ترین سرعت کاهش وزن است؛ اگر سریع‌تر پیش می‌روید، کالری روزانه‌تان را کمی
        بیشتر کنید.
      </p>
    </section>
  );
}
