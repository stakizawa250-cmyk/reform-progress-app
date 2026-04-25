"use client";

import { useState } from "react";
import { MonthlyCard } from "@/components/monthly-card";
import { ProjectCard } from "@/components/project-card";
import { useStore } from "@/components/store";
import { calculateMonthlySales } from "@/lib/calculations";
import { addMonths, formatMonthJa, toMonthKey } from "@/lib/date";

export default function ForecastPage() {
  const { projects, targets } = useStore();
  const months = [0, 1, 2, 3].map((i) => toMonthKey(addMonths(new Date(), i)));
  const summaries = months.map((month) => calculateMonthlySales(projects, month, targets.find((t) => t.month === month)?.targetAmount ?? 0));
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">売上見込み</h2>
      <div className="grid gap-3 md:grid-cols-2">
        {summaries.map((s) => (
          <button key={s.month} className="text-left" onClick={() => setSelectedMonth(s.month)}>
            <MonthlyCard s={s} />
          </button>
        ))}
      </div>

      {selectedMonth && (
        <section>
          <h3 className="mb-2 text-lg font-semibold">{formatMonthJa(selectedMonth)} の案件一覧</h3>
          <div className="grid gap-3 md:grid-cols-2">
            {projects.filter((p) => p.targetSalesMonth === selectedMonth).map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
