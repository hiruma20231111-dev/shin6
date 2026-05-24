/**
 * 3士業（税理士・行政書士・社労士）の共通コンテンツ型。
 * 各データファイルは `satisfies ProfessionContent` で型充足することで、
 * 構造の差分や差し込み忘れをコンパイル時に検出する。
 * 士業ごとに独自プロパティを追加することは禁止する（型を拡張しない）。
 */

export type ProfessionId =
  | 'tax_accountant'
  | 'administrative_scrivener'
  | 'social_insurance_labor_consultant';

export type ProfessionTheme = {
  /** 主カラー。バナーやCTA等の主役色 */
  primary: string;
  /** 主カラーの濃色。ホバーや見出し下線で使用 */
  primaryDark: string;
  /** 主カラーの淡色。背景レイヤーで使用 */
  primaryLight: string;
  /** 主カラーの極淡色。セクション背景に最薄ベタで使用 */
  primarySoft: string;
  /** 差し色（ゴールド/ボルドー/深緑等の落ち着いた色味） */
  accent: string;
  /** ベース面の僅かなトーン（純白とは別の紙色） */
  surface: string;
};

export type ProfessionStat = {
  value: number;
  suffix: string;
  label: string;
};

export type ProfessionHero = {
  /** 上部に小さく表示する緊急性訴求（決算期・申請期限など） */
  urgencyBadge: string;
  /** メインキャッチ。明朝体で大きく表示 */
  headline: string;
  /** メインキャッチの直下に置くハイライトコピー */
  highlight: string;
  /** 説明本文（2〜3行） */
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
  /** ヒーロー下にカウントアップ表示する実績数字 */
  stats: ProfessionStat[];
};

export type ProfessionProblem = {
  title: string;
  description: string;
};

export type ProfessionStrength = {
  /** "01" / "02" / "03" 形式の連番 */
  number: string;
  title: string;
  description: string;
};

export type ProfessionService = {
  title: string;
  description: string;
  features: string[];
};

export type ProfessionPricingPlan = {
  name: string;
  /** 表示用の整形済み価格文字列（例: "月額 30,000円〜"） */
  price: string;
  /** 補足単位（例: "（税抜）"） */
  unit: string;
  description: string;
  features: string[];
  /** メインで推したいプランを強調 */
  featured: boolean;
};

export type ProfessionFlowStep = {
  /** "STEP 01" 等の表示用ラベル */
  step: string;
  title: string;
  description: string;
};

export type ProfessionTestimonial = {
  name: string;
  business: string;
  comment: string;
};

export type ProfessionFaqItem = {
  question: string;
  answer: string;
};

export type ProfessionOffice = {
  name: string;
  address: string;
  tel: string;
  hours: string;
  closed: string;
  email: string;
};

export type ProfessionContent = {
  id: ProfessionId;
  /** タブ表示用の短い名称（例: "税理士"） */
  label: string;
  /** 補助表記（例: "Tax Accountant"） */
  labelEn: string;
  /** 事務所種別の正式名称（例: "税理士事務所"） */
  fullLabel: string;
  representativeName: string;
  representativeTitle: string;
  theme: ProfessionTheme;
  hero: ProfessionHero;
  problems: {
    heading: string;
    leadCopy: string;
    items: ProfessionProblem[];
  };
  strengths: {
    heading: string;
    leadCopy: string;
    items: ProfessionStrength[];
  };
  services: {
    heading: string;
    leadCopy: string;
    items: ProfessionService[];
  };
  pricing: {
    heading: string;
    leadCopy: string;
    notice: string;
    plans: ProfessionPricingPlan[];
  };
  flow: {
    heading: string;
    leadCopy: string;
    steps: ProfessionFlowStep[];
  };
  testimonials: {
    heading: string;
    leadCopy: string;
    items: ProfessionTestimonial[];
  };
  faq: {
    heading: string;
    leadCopy: string;
    items: ProfessionFaqItem[];
  };
  office: ProfessionOffice;
};
