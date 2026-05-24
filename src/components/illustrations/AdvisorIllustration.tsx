/** 顧問・専門家を象徴するシンプルなSVG。代表者プロフィール枠で使用。 */
export function AdvisorIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="代表者のシルエットイラスト"
    >
      <circle cx="100" cy="100" r="96" fill="var(--color-primary-soft)" />
      <circle cx="100" cy="80" r="34" fill="var(--color-primary)" />
      <path
        d="M 30 200 Q 30 130 100 130 Q 170 130 170 200 Z"
        fill="var(--color-primary-dark)"
      />
      {/* シャツ（白）と差し色のネクタイ */}
      <path d="M 80 130 L 100 150 L 120 130 L 120 180 L 80 180 Z" fill="#ffffff" />
      <path d="M 96 134 L 100 150 L 104 134 L 108 180 L 92 180 Z" fill="var(--color-accent)" />
    </svg>
  );
}
