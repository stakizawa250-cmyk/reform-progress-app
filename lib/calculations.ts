import { CONFIRMED_STATUSES, FORECAST_STATUSES, PROBABILITY_FACTOR, STATUSES } from "./constants";
import { dateOnly } from "./date";
import { Project } from "./types";

export const estimate = (p: Project): number => p.estimateAmount ?? 0;
export const weightedEstimate = (p: Project): number => estimate(p) * (PROBABILITY_FACTOR[p.probability] ?? 0);

export const calculateMonthlySales = (projects: Project[], month: string, target: number) => {
  const scoped = projects.filter((p) => p.isSalesForecastTarget && p.targetSalesMonth === month);
  const confirmed = scoped.filter((p) => CONFIRMED_STATUSES.has(p.status)).reduce((sum, p) => sum + estimate(p), 0);
  const forecast = scoped.filter((p) => FORECAST_STATUSES.has(p.status)).reduce((sum, p) => sum + estimate(p), 0);
  const weighted = scoped.reduce((sum, p) => sum + weightedEstimate(p), 0);
  const holdCount = scoped.filter((p) => p.status === "保留").length;
  const gap = target - weighted;
  const achievement = target > 0 ? Math.round((weighted / target) * 100) : 0;
  return {
    month,
    target,
    confirmed,
    forecast,
    weighted,
    gap,
    achievement,
    count: scoped.length,
    holdCount,
    items: scoped
  };
};

export const statusCounts = (projects: Project[]) =>
  STATUSES.map((status) => ({ status, count: projects.filter((p) => p.status === status).length }));

export const taskBuckets = (projects: Project[]) => {
  const today = dateOnly(new Date());
  const in3 = dateOnly(new Date(Date.now() + 1000 * 60 * 60 * 24 * 3));

  const overdue = projects.filter((p) => p.nextActionDate && p.nextActionDate < today);
  const todayItems = projects.filter((p) => p.nextActionDate === today);
  const within3Days = projects.filter((p) => p.nextActionDate && p.nextActionDate > today && p.nextActionDate <= in3);
  const noDate = projects.filter((p) => !p.nextActionDate);

  return { overdue, todayItems, within3Days, noDate };
};

export const priorityRank = (project: Project): number => {
  const today = dateOnly(new Date());
  const in3 = dateOnly(new Date(Date.now() + 1000 * 60 * 60 * 24 * 3));
  if (project.nextActionDate && project.nextActionDate < today) return 1;
  if (project.nextActionDate === today) return 2;
  if (project.nextActionDate && project.nextActionDate <= in3) return 3;
  if (project.nextActionDate) return 4;
  return 5;
};
