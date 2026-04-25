import { formatMonthJa, formatYen } from "@/lib/date";
import { ProgressBar } from "./progress-bar";

export type MonthlySummary = {
  month: string;
  target: number;
  confirmed: number;
  forecast: number;
  weighted: number;
  gap: number;
  achievement: number;
  count: number;
  holdCount: number;
};

export function MonthlyCard({ s }: { s: MonthlySummary }) {
  const gapText = s.gap > 0 ? `目標まで ${formatYen(s.gap)} 不足` : `目標を ${formatYen(Math.abs(s.gap))} 超過`;
  const gapColor = s.gap > 0 ? "text-red-600" : "text-green-600";
  return (
    <article className="card space-y-2">
      <h3 className="text-lg font-bold">{formatMonthJa(s.month)}</h3>
      <p className="text-sm">売上目標: {formatYen(s.target)}</p>
      <p className="text-sm">確定売上: {formatYen(s.confirmed)}</p>
      <p className="text-sm">見込み売上: {formatYen(s.forecast)}</p>
      <p className="text-sm">加重見込み売上: {formatYen(s.weighted)}</p>
      <p className={`text-sm font-medium ${gapColor}`}>{gapText}</p>
      <p className="text-sm">達成率: {s.achievement}% / 対象案件数: {s.count}件 / 保留: {s.holdCount}件</p>
      <ProgressBar value={s.achievement} />
    </article>
  );
}
