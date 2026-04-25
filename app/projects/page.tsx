"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { useStore } from "@/components/store";
import { weightedEstimate, priorityRank } from "@/lib/calculations";
import { CATEGORIES, PROBABILITIES, SOURCES, STATUSES } from "@/lib/constants";
import { SortMode } from "@/lib/types";

export default function ProjectsPage() {
  const { projects } = useStore();
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<SortMode>("priority");
  const [filters, setFilters] = useState({ status: "", category: "", area: "", probability: "", source: "", month: "" });

  const data = useMemo(() => {
    const lower = q.toLowerCase();
    let list = projects.filter((p) => {
      const inSearch = [p.customerName, p.area, p.workSummary, p.memo].join(" ").toLowerCase().includes(lower);
      return (
        inSearch &&
        (!filters.status || p.status === filters.status) &&
        (!filters.category || p.category === filters.category) &&
        (!filters.area || p.area === filters.area) &&
        (!filters.probability || p.probability === filters.probability) &&
        (!filters.source || p.source === filters.source) &&
        (!filters.month || p.targetSalesMonth === filters.month)
      );
    });

    list = [...list].sort((a, b) => {
      if (sort === "priority") return priorityRank(a) - priorityRank(b) || (a.nextActionDate ?? "9999").localeCompare(b.nextActionDate ?? "9999");
      if (sort === "updatedDesc") return b.updatedAt.localeCompare(a.updatedAt);
      if (sort === "estimateDesc") return (b.estimateAmount ?? 0) - (a.estimateAmount ?? 0);
      if (sort === "probabilityDesc") return weightedEstimate(b) - weightedEstimate(a);
      return (a.targetSalesMonth ?? "9999-99").localeCompare(b.targetSalesMonth ?? "9999-99");
    });
    return list;
  }, [projects, q, filters, sort]);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">案件一覧</h2>
      <section className="card space-y-2">
        <input className="input" placeholder="顧客名・エリア・工事内容・メモで検索" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="grid gap-2 md:grid-cols-3">
          <Select label="ステータス" value={filters.status} options={STATUSES} onChange={(v) => setFilters({ ...filters, status: v })} />
          <Select label="工事カテゴリ" value={filters.category} options={CATEGORIES} onChange={(v) => setFilters({ ...filters, category: v })} />
          <Field label="エリア"><input className="input" value={filters.area} onChange={(e) => setFilters({ ...filters, area: e.target.value })} /></Field>
          <Select label="確度" value={filters.probability} options={PROBABILITIES} onChange={(v) => setFilters({ ...filters, probability: v })} />
          <Select label="発生経路" value={filters.source} options={SOURCES} onChange={(v) => setFilters({ ...filters, source: v })} />
          <Field label="売上計上予定月"><input type="month" className="input" value={filters.month} onChange={(e) => setFilters({ ...filters, month: e.target.value })} /></Field>
        </div>
        <Field label="並び替え">
          <select className="input" value={sort} onChange={(e) => setSort(e.target.value as SortMode)}>
            <option value="priority">要対応順</option>
            <option value="updatedDesc">更新日が新しい順</option>
            <option value="estimateDesc">見積金額が大きい順</option>
            <option value="probabilityDesc">確度が高い順</option>
            <option value="salesMonthAsc">売上計上予定月が近い順</option>
          </select>
        </Field>
      </section>

      <p className="text-sm text-slate-600">{data.length}件</p>
      <div className="grid gap-3 md:grid-cols-2">{data.map((p) => <ProjectCard key={p.id} project={p} />)}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label>
      <span className="label">{label}</span>
      {children}
    </label>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (v: string) => void }) {
  return (
    <Field label={label}>
      <select className="input" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">すべて</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Field>
  );
}
