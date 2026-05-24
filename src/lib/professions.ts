import { administrativeScrivenerContent } from '@/data/administrativeScrivener';
import { socialInsuranceLaborConsultantContent } from '@/data/socialInsuranceLaborConsultant';
import { taxAccountantContent } from '@/data/taxAccountant';
import type { ProfessionContent, ProfessionId } from '@/types/profession';

/**
 * 士業ID → コンテンツのルックアップ。
 * タブUIから ID で切り替えるため、配列インデックスではなくマップ参照とする。
 */
export const professionMap: Record<ProfessionId, ProfessionContent> = {
  tax_accountant: taxAccountantContent,
  administrative_scrivener: administrativeScrivenerContent,
  social_insurance_labor_consultant: socialInsuranceLaborConsultantContent,
};

/** タブ表示順（デザイン上の意図的な並び） */
export const PROFESSION_ORDER: readonly ProfessionId[] = [
  'tax_accountant',
  'administrative_scrivener',
  'social_insurance_labor_consultant',
] as const;

/** ページ初期表示時のデフォルト士業 */
export const DEFAULT_PROFESSION_ID: ProfessionId = 'tax_accountant';
