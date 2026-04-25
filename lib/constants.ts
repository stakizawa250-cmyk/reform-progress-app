export const APP_NAME = "リフォーム案件ボード";

export const STATUSES = [
  "相談あり",
  "現地調査待ち",
  "現地調査済み",
  "見積作成中",
  "見積提出済み",
  "追客中",
  "内諾",
  "契約済み",
  "工事準備中",
  "工事中",
  "完了",
  "失注",
  "保留"
] as const;

export const SOURCES = ["CM経由", "レンタル営業ヒアリング", "既存顧客", "紹介", "チラシ", "その他"] as const;
export const CATEGORIES = [
  "浴室",
  "トイレ",
  "洗面",
  "キッチン",
  "内装",
  "外装",
  "外構",
  "間取り変更",
  "手すり・介護改修",
  "その他"
] as const;
export const PROBABILITIES = ["20%", "50%", "80%", "内諾", "契約済み", "失注"] as const;
export const LOST_REASONS = ["価格", "他社決定", "提案内容", "時期未定", "家族反対", "予算不足", "連絡不通", "その他"] as const;

export const CONFIRMED_STATUSES = new Set(["契約済み", "工事準備中", "工事中", "完了"]);
export const FORECAST_STATUSES = new Set(["見積提出済み", "追客中", "内諾"]);
export const EXCLUDED_STATUSES = new Set(["失注"]);

export const PROBABILITY_FACTOR: Record<string, number> = {
  "20%": 0.2,
  "50%": 0.5,
  "80%": 0.8,
  内諾: 0.9,
  契約済み: 1,
  失注: 0
};

export const STORAGE_KEYS = {
  projects: "reform-board-projects",
  targets: "reform-board-monthly-targets"
} as const;
