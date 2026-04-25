import { addMonths, toMonthKey } from "./date";
import { MonthlySalesTarget, Project } from "./types";

const now = new Date();
const thisMonth = toMonthKey(now);
const nextMonth = toMonthKey(addMonths(now, 1));
const thirdMonth = toMonthKey(addMonths(now, 2));

const nowIso = new Date().toISOString();

export const initialProjects: Project[] = [
  {
    id: crypto.randomUUID(),
    customerName: "山田様",
    area: "静岡市",
    source: "既存顧客",
    category: "トイレ",
    workSummary: "トイレ・洗面・内装",
    requestDetail: "内容変更後の再見積提出希望",
    status: "見積作成中",
    estimateAmount: 1500000,
    budget: "150万円前後",
    probability: "50%",
    targetSalesMonth: thisMonth,
    isSalesForecastTarget: true,
    nextAction: "GW明けにFAXで再見積提出",
    memo: "初回見積2,080,000円は予算オーバー。トイレ全体、玄関と洗面所の床、クロス1階のみへ内容変更。",
    notes: [],
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: crypto.randomUUID(),
    customerName: "佐藤様",
    area: "港北区",
    source: "紹介",
    category: "浴室",
    workSummary: "浴室交換",
    requestDetail: "相見積中",
    status: "見積提出済み",
    estimateAmount: 1800000,
    budget: "200万円以内",
    probability: "20%",
    targetSalesMonth: nextMonth,
    isSalesForecastTarget: true,
    nextAction: "他社見積の状況確認",
    memo: "相見積もり中。価格だけでなく提案内容の違いを説明する必要あり。",
    notes: [],
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: crypto.randomUUID(),
    customerName: "鈴木様",
    area: "焼津市",
    source: "CM経由",
    category: "手すり・介護改修",
    workSummary: "手すり設置",
    requestDetail: "現地確認前",
    status: "現地調査待ち",
    estimateAmount: 300000,
    budget: "補助金活用",
    probability: "50%",
    targetSalesMonth: thisMonth,
    isSalesForecastTarget: true,
    nextAction: "CMに訪問許可を確認",
    memo: "利用者宅で不便の相談あり。CMへの配慮を前提に進める。",
    notes: [],
    createdAt: nowIso,
    updatedAt: nowIso
  }
];

export const initialTargets: MonthlySalesTarget[] = [
  { month: thisMonth, targetAmount: 3000000 },
  { month: nextMonth, targetAmount: 5000000 },
  { month: thirdMonth, targetAmount: 4000000 }
];
