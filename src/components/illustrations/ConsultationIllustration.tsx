/** 面談シーンを抽象化したSVG。サービス紹介セクションで使用。 */
export function ConsultationIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 240"
      className={className}
      role="img"
      aria-label="お客様との面談シーンのイラスト"
    >
      <rect width="320" height="240" rx="12" fill="var(--color-primary-soft)" />
      {/* テーブル */}
      <rect x="40" y="160" width="240" height="14" rx="2" fill="var(--color-primary)" opacity="0.85" />
      <rect x="60" y="174" width="6" height="40" fill="var(--color-primary-dark)" />
      <rect x="254" y="174" width="6" height="40" fill="var(--color-primary-dark)" />
      {/* 左の人物 */}
      <g transform="translate(70 80)">
        <circle cx="20" cy="20" r="18" fill="var(--color-primary-dark)" />
        <path d="M 0 80 Q 0 40 20 40 Q 40 40 40 80 Z" fill="var(--color-primary)" />
      </g>
      {/* 右の人物（代表） */}
      <g transform="translate(210 70)">
        <circle cx="20" cy="20" r="20" fill="var(--color-accent)" />
        <path d="M -4 80 Q -4 40 20 40 Q 44 40 44 80 Z" fill="var(--color-primary-dark)" />
      </g>
      {/* 中央の書類 */}
      <rect x="125" y="135" width="70" height="22" rx="2" fill="#ffffff" stroke="var(--color-primary-light)" strokeOpacity="0.5" />
      <line x1="135" y1="142" x2="180" y2="142" stroke="var(--color-primary)" strokeOpacity="0.5" />
      <line x1="135" y1="149" x2="170" y2="149" stroke="var(--color-primary)" strokeOpacity="0.3" />
    </svg>
  );
}
