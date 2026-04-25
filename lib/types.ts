export type ProjectNote = {
  id: string;
  date: string;
  text: string;
};

export type Project = {
  id: string;
  customerName: string;
  area: string;
  phone?: string;
  fax?: string;
  email?: string;
  source: string;
  category: string;
  workSummary: string;
  requestDetail: string;
  status: string;
  estimateAmount?: number;
  budget?: string;
  probability: string;
  targetSalesMonth?: string;
  isSalesForecastTarget: boolean;
  nextAction: string;
  nextActionDate?: string;
  memo: string;
  notes: ProjectNote[];
  lostReason?: string;
  lostMemo?: string;
  createdAt: string;
  updatedAt: string;
};

export type MonthlySalesTarget = {
  month: string;
  targetAmount: number;
};

export type SortMode =
  | "priority"
  | "updatedDesc"
  | "estimateDesc"
  | "probabilityDesc"
  | "salesMonthAsc";
