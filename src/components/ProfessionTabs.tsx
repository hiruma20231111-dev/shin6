'use client';

import { PROFESSION_ORDER, professionMap } from '@/lib/professions';
import type { ProfessionId } from '@/types/profession';

type ProfessionTabsProps = {
  activeId: ProfessionId;
  onSelect: (id: ProfessionId) => void;
  /** 切替中フラグ。連打抑止のため受け取りタブ自体は無効化する */
  disabled: boolean;
};

export function ProfessionTabs({ activeId, onSelect, disabled }: ProfessionTabsProps) {
  return (
    <nav
      aria-label="士業の種別を切り替える"
      className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70"
    >
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-4 py-3 md:px-6 md:py-4">
        <div className="flex items-baseline gap-2">
          <span className="font-serif text-lg text-primary md:text-xl">士業LP</span>
          <span className="hidden text-xs tracking-widest text-ink-mute md:inline">
            / 3 Practice Areas
          </span>
        </div>
        <div
          role="tablist"
          aria-label="士業の切替"
          className="flex items-center gap-1 rounded-full border border-line bg-paper p-1 shadow-inner"
        >
          {PROFESSION_ORDER.map((id) => {
            const content = professionMap[id];
            const active = id === activeId;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`profession-panel-${id}`}
                disabled={disabled}
                onClick={() => onSelect(id)}
                className={[
                  'relative inline-flex items-center justify-center rounded-full px-3 py-2 text-xs font-medium tracking-wide transition-colors md:px-5 md:py-2.5 md:text-sm',
                  active
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-ink-soft hover:text-primary',
                  disabled && !active ? 'cursor-not-allowed opacity-60' : '',
                ].join(' ')}
              >
                {content.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
