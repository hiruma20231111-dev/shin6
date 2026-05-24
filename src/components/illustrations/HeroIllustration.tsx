/**
 * ヒーロー用のSVGイラスト。
 * グレーボックスのプレースホルダーは禁止のため、最小構成のラインベース
 * 抽象モチーフ（書類＋人物のシルエット）で代替する。色はテーマカラーを継承。
 */
export function HeroIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 480"
      className={className}
      role="img"
      aria-label="代表者と書類のイメージイラスト"
    >
      <defs>
        <linearGradient id="hero-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-primary-soft)" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <circle cx="240" cy="240" r="220" fill="url(#hero-bg)" />
      <circle cx="240" cy="240" r="220" fill="none" stroke="var(--color-primary-light)" strokeOpacity="0.18" />

      {/* 背景の書類 */}
      <g transform="translate(120 110)">
        <rect width="180" height="230" rx="6" fill="#ffffff" stroke="var(--color-primary-light)" strokeOpacity="0.4" />
        <line x1="20" y1="40" x2="160" y2="40" stroke="var(--color-primary)" strokeOpacity="0.35" strokeWidth="2" />
        <line x1="20" y1="60" x2="120" y2="60" stroke="var(--color-ink-mute, #b5b5b5)" strokeOpacity="0.4" />
        <line x1="20" y1="78" x2="150" y2="78" stroke="var(--color-ink-mute, #b5b5b5)" strokeOpacity="0.4" />
        <line x1="20" y1="96" x2="100" y2="96" stroke="var(--color-ink-mute, #b5b5b5)" strokeOpacity="0.4" />
        <rect x="20" y="130" width="140" height="60" rx="4" fill="var(--color-primary-soft)" />
        <line x1="32" y1="150" x2="80" y2="150" stroke="var(--color-primary)" strokeOpacity="0.5" strokeWidth="2" />
        <line x1="32" y1="168" x2="120" y2="168" stroke="var(--color-primary)" strokeOpacity="0.3" />
      </g>

      {/* 人物（半身シルエット） */}
      <g transform="translate(260 180)">
        <circle cx="60" cy="50" r="38" fill="var(--color-primary)" />
        <path
          d="M 0 200 Q 0 110 60 110 Q 120 110 120 200 Z"
          fill="var(--color-primary-dark)"
        />
        <rect x="48" y="120" width="24" height="30" fill="#ffffff" />
        <line x1="60" y1="130" x2="60" y2="170" stroke="var(--color-accent)" strokeWidth="2" />
      </g>

      {/* アクセントのチェック */}
      <g transform="translate(340 110)">
        <circle cx="0" cy="0" r="28" fill="var(--color-accent)" />
        <polyline points="-10,2 -3,9 10,-6" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
