export const toMonthKey = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
};

export const addMonths = (date: Date, months: number): Date => {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months);
  return next;
};

export const formatYen = (n: number): string => `￥${Math.round(n).toLocaleString("ja-JP")}`;

export const formatDateJa = (d?: string): string => {
  if (!d) return "未設定";
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return "未設定";
  return new Intl.DateTimeFormat("ja-JP", { year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
};

export const formatMonthJa = (month?: string): string => {
  if (!month) return "未設定";
  const [y, m] = month.split("-");
  if (!y || !m) return "未設定";
  return `${y}年${Number(m)}月`;
};

export const dateOnly = (d: Date): string => new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString().slice(0, 10);
