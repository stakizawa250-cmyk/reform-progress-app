import { Project } from "@/lib/types";

const statusColor: Record<string, string> = {
  契約済み: "bg-green-100 text-green-700",
  工事準備中: "bg-green-100 text-green-700",
  工事中: "bg-green-100 text-green-700",
  完了: "bg-green-100 text-green-700",
  失注: "bg-slate-200 text-slate-700",
  保留: "bg-slate-100 text-slate-700"
};

export const StatusBadge = ({ status }: { status: string }) => (
  <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusColor[status] ?? "bg-blue-100 text-blue-700"}`}>{status}</span>
);

export const ProbabilityBadge = ({ probability }: { probability: Project["probability"] }) => {
  const color = probability === "契約済み" ? "bg-green-100 text-green-700" : probability === "失注" ? "bg-slate-200 text-slate-700" : "bg-amber-100 text-amber-700";
  return <span className={`rounded-full px-2 py-1 text-xs font-medium ${color}`}>{probability}</span>;
};
