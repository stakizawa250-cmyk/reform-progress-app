"use client";

import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ProbabilityBadge, StatusBadge } from "@/components/badges";
import { emptyProjectForm, ProjectForm } from "@/components/project-form";
import { useStore } from "@/components/store";
import { weightedEstimate } from "@/lib/calculations";
import { formatDateJa, formatMonthJa, formatYen } from "@/lib/date";

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { projects, updateProject, deleteProject, addNote } = useStore();
  const project = useMemo(() => projects.find((p) => p.id === id), [projects, id]);
  const [memoInput, setMemoInput] = useState("");

  if (!project) return <p>案件が見つかりません。</p>;

  const quick = {
    status: project.status,
    nextAction: project.nextAction,
    nextActionDate: project.nextActionDate ?? "",
    probability: project.probability,
    targetSalesMonth: project.targetSalesMonth ?? ""
  };

  return (
    <div className="space-y-4">
      <section className="card space-y-2">
        <h2 className="text-xl font-bold">{project.customerName}</h2>
        <p className="font-medium">{project.workSummary}</p>
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={project.status} />
          <ProbabilityBadge probability={project.probability} />
          <span>見積: {formatYen(project.estimateAmount ?? 0)}</span>
          <span>売上月: {formatMonthJa(project.targetSalesMonth)}</span>
          <span>加重: {formatYen(weightedEstimate(project))}</span>
          <span>次回対応日: {formatDateJa(project.nextActionDate)}</span>
        </div>
      </section>

      <section className="card space-y-2">
        <h3 className="font-semibold">次の一手</h3>
        <div className="grid gap-2 md:grid-cols-5">
          <input className="input" value={quick.status} onChange={(e) => updateProject(project.id, { status: e.target.value })} />
          <input className="input" value={quick.nextAction} onChange={(e) => updateProject(project.id, { nextAction: e.target.value })} />
          <input className="input" type="date" value={quick.nextActionDate} onChange={(e) => updateProject(project.id, { nextActionDate: e.target.value })} />
          <input className="input" value={quick.probability} onChange={(e) => updateProject(project.id, { probability: e.target.value })} />
          <input className="input" type="month" value={quick.targetSalesMonth} onChange={(e) => updateProject(project.id, { targetSalesMonth: e.target.value })} />
        </div>
      </section>

      <section className="card">
        <h3 className="mb-2 font-semibold">全項目編集</h3>
        <ProjectForm value={{ ...emptyProjectForm(), ...project }} onChange={(v) => updateProject(project.id, v)} />
      </section>

      <section className="card space-y-2">
        <h3 className="font-semibold">メモ履歴</h3>
        <div className="flex gap-2">
          <input className="input" value={memoInput} onChange={(e) => setMemoInput(e.target.value)} placeholder="メモ追加" />
          <button
            className="rounded-lg bg-slate-900 px-4 py-2 text-white"
            onClick={() => {
              if (!memoInput.trim()) return;
              addNote(project.id, memoInput.trim());
              setMemoInput("");
            }}
          >
            追加
          </button>
        </div>
        {project.notes.map((n) => (
          <article key={n.id} className="rounded-lg border border-slate-200 p-2 text-sm">
            <p className="text-slate-500">{formatDateJa(n.date)}</p>
            <p>{n.text}</p>
          </article>
        ))}
      </section>

      <button
        className="rounded-lg bg-red-600 px-4 py-2 text-white"
        onClick={() => {
          if (confirm("この案件を削除しますか？")) {
            deleteProject(project.id);
            router.push("/projects");
          }
        }}
      >
        案件を削除
      </button>
    </div>
  );
}
