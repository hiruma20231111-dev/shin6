import type { ProfessionContent } from '@/types/profession';

export function SiteFooter({ content }: { content: ProfessionContent }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-paper py-10">
      <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-4 px-6 md:flex-row md:items-center">
        <div>
          <p className="font-serif text-base text-primary">{content.office.name}</p>
          <p className="mt-1 text-xs text-ink-mute">{content.office.address}</p>
        </div>
        <p className="text-xs text-ink-mute">
          © {year} {content.office.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
