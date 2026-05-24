'use client';

import { useState, type ReactNode } from 'react';

type AccordionItemProps = {
  question: string;
  children: ReactNode;
};

/**
 * FAQ用のアコーディオン。
 * 装飾アニメは控えめに、max-height + opacity の2軸トランジションで開閉する。
 */
export function AccordionItem({ question, children }: AccordionItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-line">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-primary"
      >
        <span className="flex items-start gap-4">
          <span className="font-serif text-lg text-accent leading-none mt-1">Q.</span>
          <span className="text-base font-medium leading-relaxed text-ink md:text-lg">
            {question}
          </span>
        </span>
        <span
          aria-hidden
          className={[
            'mt-1 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-line text-primary transition-transform duration-300',
            open ? 'rotate-45' : 'rotate-0',
          ].join(' ')}
        >
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="6" y1="1" x2="6" y2="11" />
            <line x1="1" y1="6" x2="11" y2="6" />
          </svg>
        </span>
      </button>
      <div
        className={[
          'grid overflow-hidden transition-all duration-300 ease-out',
          open ? 'grid-rows-[1fr] opacity-100 pb-5' : 'grid-rows-[0fr] opacity-0',
        ].join(' ')}
      >
        <div className="min-h-0">
          <div className="flex items-start gap-4 pl-1">
            <span className="font-serif text-lg text-primary leading-none mt-1">A.</span>
            <p className="text-sm leading-relaxed text-ink-soft md:text-base">{children}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
