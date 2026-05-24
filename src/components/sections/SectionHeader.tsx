type SectionHeaderProps = {
  eyebrow: string;
  heading: string;
  leadCopy?: string;
  align?: 'left' | 'center';
};

/** セクション共通の見出しブロック（明朝体＋小見出し）。 */
export function SectionHeader({ eyebrow, heading, leadCopy, align = 'center' }: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignClass}`}>
      <p className="flex items-center gap-3 text-xs tracking-[0.24em] text-accent uppercase">
        {align === 'center' && <span className="h-px w-8 bg-accent/60" />}
        {eyebrow}
        {align === 'center' && <span className="h-px w-8 bg-accent/60" />}
      </p>
      <h2 className="mt-4 whitespace-pre-line font-serif text-3xl leading-tight text-ink md:text-4xl">
        {heading}
      </h2>
      {leadCopy && (
        <p className="mt-5 text-sm leading-relaxed text-ink-soft md:text-base">{leadCopy}</p>
      )}
    </div>
  );
}
