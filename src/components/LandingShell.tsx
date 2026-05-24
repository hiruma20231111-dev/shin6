'use client';

import { useCallback, useState, type CSSProperties } from 'react';

import { ProfessionLanding } from '@/components/ProfessionLanding';
import { ProfessionTabs } from '@/components/ProfessionTabs';
import { SiteFooter } from '@/components/SiteFooter';
import { DEFAULT_PROFESSION_ID, professionMap } from '@/lib/professions';
import type { ProfessionId } from '@/types/profession';

// 切替時の「フェードアウト → コンテンツ差し替え → フェードイン」の所要時間。
// 短すぎるとパッと見の切り替わりが安っぽくなり、長すぎると待たされる印象になる。
const TRANSITION_OUT_MS = 220;
const TRANSITION_IN_MS = 320;

/**
 * 3士業切替の制御層。
 * 切替は単純な display:none ではなく、活性なツリーだけを React 上で再マウントし、
 * 一段のフェード経由で差し替える。これによりセクション内の IntersectionObserver も
 * 切替の都度クリーンアップ→再生成され、状態の取り残しが起きない。
 */
export function LandingShell() {
  const [activeId, setActiveId] = useState<ProfessionId>(DEFAULT_PROFESSION_ID);
  const [renderedId, setRenderedId] = useState<ProfessionId>(DEFAULT_PROFESSION_ID);
  const [phase, setPhase] = useState<'idle' | 'leaving' | 'entering'>('idle');

  const handleSelect = useCallback(
    (nextId: ProfessionId) => {
      if (nextId === activeId || phase !== 'idle') return;

      setActiveId(nextId);
      setPhase('leaving');

      window.setTimeout(() => {
        setRenderedId(nextId);
        // ページ最上部まで戻し、新しい士業のヒーローから読み始められるようにする。
        window.scrollTo({ top: 0, behavior: 'auto' });
        setPhase('entering');
        window.setTimeout(() => setPhase('idle'), TRANSITION_IN_MS);
      }, TRANSITION_OUT_MS);
    },
    [activeId, phase]
  );

  const content = professionMap[renderedId];

  // テーマカラーは CSS 変数で配り、Tailwind の `bg-primary` 等が
  // 切替対象の士業色を参照する構成にする。
  const themeStyle: CSSProperties = {
    ['--color-primary' as string]: content.theme.primary,
    ['--color-primary-dark' as string]: content.theme.primaryDark,
    ['--color-primary-light' as string]: content.theme.primaryLight,
    ['--color-primary-soft' as string]: content.theme.primarySoft,
    ['--color-accent' as string]: content.theme.accent,
    ['--color-surface' as string]: content.theme.surface,
  };

  const transitionClass =
    phase === 'leaving'
      ? 'opacity-0 translate-y-1'
      : phase === 'entering'
      ? 'opacity-100 translate-y-0'
      : 'opacity-100 translate-y-0';

  const transitionDuration =
    phase === 'leaving' ? `${TRANSITION_OUT_MS}ms` : `${TRANSITION_IN_MS}ms`;

  return (
    <div style={themeStyle} className="min-h-screen bg-paper text-ink antialiased">
      <ProfessionTabs activeId={activeId} onSelect={handleSelect} disabled={phase !== 'idle'} />
      <main
        className={['transition-all ease-out will-change-[opacity,transform]', transitionClass].join(' ')}
        style={{ transitionDuration }}
        // key を切ることで配下ツリー全体が再マウントされる。
        // セクション内の Observer も同時にクリーンアップ→再生成される。
        key={renderedId}
      >
        <ProfessionLanding content={content} />
      </main>
      <SiteFooter content={content} />
    </div>
  );
}
