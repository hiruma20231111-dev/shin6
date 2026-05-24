import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeader } from '@/components/sections/SectionHeader';
import type { ProfessionContent } from '@/types/profession';

const FADE_STEP_MS = 100;

export function Pricing({ content }: { content: ProfessionContent }) {
  const { pricing } = content;
  return (
    <section id="pricing" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-content px-6">
        <FadeIn>
          <SectionHeader
            eyebrow="Pricing"
            heading={pricing.heading}
            leadCopy={pricing.leadCopy}
          />
        </FadeIn>

        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-3 md:items-stretch md:gap-7">
          {pricing.plans.map((plan, index) => (
            <FadeIn
              key={plan.name}
              delay={index * FADE_STEP_MS}
              className={[
                'relative flex flex-col rounded-xl border bg-white px-7 py-9 md:px-8 md:py-10',
                plan.featured
                  ? 'border-primary shadow-[0_8px_30px_rgba(0,0,0,0.06)] md:-translate-y-2'
                  : 'border-line',
              ].join(' ')}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-[11px] tracking-wider text-white">
                  おすすめ
                </span>
              )}
              <p className="text-sm tracking-widest text-ink-mute">{plan.name}</p>
              <p className="mt-3 font-serif text-3xl text-primary md:text-[2rem]">{plan.price}</p>
              <p className="mt-1 text-xs text-ink-mute">{plan.unit}</p>
              <p className="mt-5 text-sm leading-relaxed text-ink-soft">{plan.description}</p>
              <ul className="mt-6 space-y-2 border-t border-line pt-5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-ink">
                    <CheckIcon className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={[
                  'mt-8 inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium transition-colors',
                  plan.featured
                    ? 'bg-primary text-white hover:bg-primary-dark'
                    : 'border border-primary/40 text-primary hover:border-primary hover:bg-primary-soft',
                ].join(' ')}
              >
                このプランで相談する
              </a>
            </FadeIn>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs text-ink-mute md:text-sm">
          {pricing.notice}
        </p>
      </div>
    </section>
  );
}

function CheckIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="3,8 7,12 13,4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
