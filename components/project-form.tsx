"use client";

import { CATEGORIES, LOST_REASONS, PROBABILITIES, SOURCES, STATUSES } from "@/lib/constants";
import { Project } from "@/lib/types";

type FormValue = Omit<Project, "id" | "createdAt" | "updatedAt" | "notes">;

export function emptyProjectForm(): FormValue {
  return {
    customerName: "",
    area: "",
    phone: "",
    fax: "",
    email: "",
    source: SOURCES[0],
    category: CATEGORIES[0],
    workSummary: "",
    requestDetail: "",
    status: STATUSES[0],
    estimateAmount: 0,
    budget: "",
    probability: PROBABILITIES[0],
    targetSalesMonth: "",
    isSalesForecastTarget: true,
    nextAction: "",
    nextActionDate: "",
    memo: "",
    lostReason: "",
    lostMemo: ""
  };
}

export function ProjectForm({ value, onChange }: { value: FormValue; onChange: (next: FormValue) => void }) {
  const set = <K extends keyof FormValue>(key: K, val: FormValue[K]) => onChange({ ...value, [key]: val });

  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Field label="顧客名"><input className="input" value={value.customerName} onChange={(e) => set("customerName", e.target.value)} /></Field>
      <Field label="住所・エリア"><input className="input" value={value.area} onChange={(e) => set("area", e.target.value)} /></Field>
      <Field label="電話番号"><input className="input" value={value.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
      <Field label="FAX"><input className="input" value={value.fax} onChange={(e) => set("fax", e.target.value)} /></Field>
      <Field label="メール"><input className="input" value={value.email} onChange={(e) => set("email", e.target.value)} /></Field>
      <Field label="発生経路"><Select value={value.source} onChange={(v) => set("source", v)} options={SOURCES} /></Field>
      <Field label="工事カテゴリ"><Select value={value.category} onChange={(v) => set("category", v)} options={CATEGORIES} /></Field>
      <Field label="工事内容"><input className="input" value={value.workSummary} onChange={(e) => set("workSummary", e.target.value)} /></Field>
      <Field label="相談内容"><input className="input" value={value.requestDetail} onChange={(e) => set("requestDetail", e.target.value)} /></Field>
      <Field label="現在ステータス"><Select value={value.status} onChange={(v) => set("status", v)} options={STATUSES} /></Field>
      <Field label="見積金額"><input className="input" type="number" value={value.estimateAmount ?? 0} onChange={(e) => set("estimateAmount", Number(e.target.value || 0))} /></Field>
      <Field label="顧客の予算感"><input className="input" value={value.budget} onChange={(e) => set("budget", e.target.value)} /></Field>
      <Field label="確度"><Select value={value.probability} onChange={(v) => set("probability", v)} options={PROBABILITIES} /></Field>
      <Field label="売上計上予定月"><input className="input" type="month" value={value.targetSalesMonth} onChange={(e) => set("targetSalesMonth", e.target.value)} /></Field>
      <Field label="売上見込み対象"><input type="checkbox" checked={value.isSalesForecastTarget} onChange={(e) => set("isSalesForecastTarget", e.target.checked)} /></Field>
      <Field label="次回アクション"><input className="input" value={value.nextAction} onChange={(e) => set("nextAction", e.target.value)} /></Field>
      <Field label="次回対応日"><input className="input" type="date" value={value.nextActionDate} onChange={(e) => set("nextActionDate", e.target.value)} /></Field>
      <div className="md:col-span-2">
        <Field label="メモ"><textarea className="input min-h-24" value={value.memo} onChange={(e) => set("memo", e.target.value)} /></Field>
      </div>
      {value.status === "失注" && (
        <>
          <Field label="失注理由"><Select value={value.lostReason ?? ""} onChange={(v) => set("lostReason", v)} options={LOST_REASONS} /></Field>
          <Field label="失注メモ"><input className="input" value={value.lostMemo} onChange={(e) => set("lostMemo", e.target.value)} /></Field>
        </>
      )}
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

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: readonly string[] }) {
  return (
    <select className="input" value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}
