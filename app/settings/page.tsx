"use client";

import { useMemo } from "react";
import { useStore } from "@/components/store";
import { addMonths, formatMonthJa, toMonthKey } from "@/lib/date";

export default function SettingsPage() {
  const { targets, setTargets } = useStore();
  const months = useMemo(() => [0, 1, 2, 3, 4, 5].map((i) => toMonthKey(addMonths(new Date(), i))), []);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">設定</h2>
      <section className="card space-y-2">
        <h3 className="font-semibold">月別売上目標（必須）</h3>
        {months.map((month) => {
          const current = targets.find((t) => t.month === month)?.targetAmount ?? 0;
          return (
            <label key={month} className="flex items-center justify-between gap-2">
              <span>{formatMonthJa(month)}</span>
              <input
                className="input max-w-48"
                type="number"
                value={current}
                onChange={(e) => {
                  const n = Number(e.target.value || 0);
                  const rest = targets.filter((t) => t.month !== month);
                  setTargets([...rest, { month, targetAmount: n }].sort((a, b) => a.month.localeCompare(b.month)));
                }}
              />
            </label>
          );
        })}
      </section>

      <section className="card text-sm text-slate-600">
        <p>ステータス一覧・工事カテゴリ一覧・発生経路一覧はMVPのため固定値で運用します。</p>
      </section>
    </div>
  );
}
