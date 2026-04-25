import Link from "next/link";
import { weightedEstimate } from "@/lib/calculations";
import { formatDateJa, formatMonthJa, formatYen } from "@/lib/date";
import { Project } from "@/lib/types";
import { ProbabilityBadge, StatusBadge } from "./badges";

export function ProjectCard({ project, href = true }: { project: Project; href?: boolean }) {
  const body = (
    <article className="card space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{project.customerName}</h3>
        <StatusBadge status={project.status} />
      </div>
      <p className="text-sm text-slate-600">{project.area} / {project.category}</p>
      <p className="font-medium">{project.workSummary || "工事内容未入力"}</p>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <span>見積: {formatYen(project.estimateAmount ?? 0)}</span>
        <span className="flex items-center gap-1">確度: <ProbabilityBadge probability={project.probability} /></span>
        <span>売上月: {formatMonthJa(project.targetSalesMonth)}</span>
        <span>加重: {formatYen(weightedEstimate(project))}</span>
      </div>
      <p className="text-sm"><strong>次回:</strong> {project.nextAction || "未設定"}</p>
      <p className="text-sm text-slate-600">次回対応日: {formatDateJa(project.nextActionDate)} / 更新: {formatDateJa(project.updatedAt)}</p>
    </article>
  );

  if (!href) return body;
  return <Link href={`/projects/${project.id}`}>{body}</Link>;
}
