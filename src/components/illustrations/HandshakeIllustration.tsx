/** 握手＝信頼を象徴するSVG。お客様の声セクションで使用。 */
export function HandshakeIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 240"
      className={className}
      role="img"
      aria-label="信頼関係を表す握手のイラスト"
    >
      <rect width="320" height="240" rx="12" fill="var(--color-primary-soft)" />
      <g transform="translate(60 100)">
        {/* 左腕 */}
        <path
          d="M 0 60 L 70 60 L 90 40 L 110 40 L 100 60 L 200 60 L 200 80 L 0 80 Z"
          fill="var(--color-primary)"
          opacity="0.92"
        />
        {/* 右腕 */}
        <path
          d="M 200 20 L 130 20 L 110 40 L 100 60 L 200 40 Z"
          fill="var(--color-primary-dark)"
        />
        {/* 中央のアクセント（信頼の象徴） */}
        <circle cx="100" cy="50" r="6" fill="var(--color-accent)" />
      </g>
    </svg>
  );
}
