"use client";

import { MonthlyCard } from "@/components/monthly-card";
import { ProjectCard } from "@/components/project-card";
import { useStore } from "@/components/store";
import { calculateMonthlySales, statusCounts, taskBuckets } from "@/lib/calculations";
import { addMonths, toMonthKey } from "@/lib/date";

export default function DashboardPage() {
  const { projects, targets } = useStore();
  const thisMonth = toMonthKey(new Date());
  const nextMonth = toMonthKey(addMonths(new Date(), 1));

  const getTarget = (month: string) => targets.find((t) => t.month === month)?.targetAmount ?? 0;
  const monthly = [thisMonth, nextMonth].map((m) => calculateMonthlySales(projects, m, getTarget(m)));
  const counts = statusCounts(projects);
  const buckets = taskBuckets(projects);

  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-3 text-lg font-bold">今月・来月の売上見込み</h2>
        <div className="grid gap-3 md:grid-cols-2">{monthly.map((s) => <MonthlyCard key={s.month} s={s} />)}</div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">進捗サマリー</h2>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 xl:grid-cols-6">
          {counts.map((s) => (
            <article key={s.status} className="card p-3 text-center">
              <p className="text-sm text-slate-600">{s.status}</p>
              <p className="text-2xl font-bold">{s.count}</p>
            </article>
          ))}
        </div>
      </section>

      <TaskList title="今日やること" items={buckets.todayItems} />
      <TaskList title="期限切れ" items={buckets.overdue} danger />
      <TaskList title="3日以内に対応する案件" items={buckets.within3Days} />
      <TaskList title="日付未設定の案件" items={buckets.noDate} warning />
    </div>
  );
}

function TaskList({ title, items, danger, warning }: { title: string; items: ReturnType<typeof useStore>["projects"]; danger?: boolean; warning?: boolean }) {
  const color = danger ? "text-red-600" : warning ? "text-amber-600" : "text-slate-900";
  return (
    <section>
      <h2 className={`mb-3 text-lg font-bold ${color}`}>{title} ({items.length}件)</h2>
      {items.length === 0 ? <p className="text-sm text-slate-500">対象案件はありません。</p> : <div className="grid gap-3 md:grid-cols-2">{items.map((p) => <ProjectCard key={p.id} project={p} />)}</div>}
    </section>
  );
}
