import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeader } from '@/components/sections/SectionHeader';
import type { ProfessionContent } from '@/types/profession';

const FADE_STEP_MS = 80;

export function Flow({ content }: { content: ProfessionContent }) {
  const { flow } = content;
  return (
    <section id="flow" className="bg-primary-soft py-20 md:py-28">
      <div className="mx-auto max-w-content px-6">
        <FadeIn>
          <SectionHeader
            eyebrow="Flow"
            heading={flow.heading}
            leadCopy={flow.leadCopy}
          />
        </FadeIn>

        <ol className="mt-14 grid gap-4 md:mt-16 md:grid-cols-4 md:gap-5">
          {flow.steps.map((step, index) => (
            <FadeIn
              key={step.step}
              as="li"
              delay={index * FADE_STEP_MS}
              className="relative flex flex-col gap-3 rounded-lg bg-white px-6 py-7"
            >
              <span className="text-[10px] font-medium tracking-[0.24em] text-accent">
                {step.step}
              </span>
              <h3 className="font-serif text-lg text-ink md:text-xl">{step.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{step.description}</p>
              {index < flow.steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute right-3 top-1/2 hidden h-px w-6 -translate-y-1/2 bg-primary/30 md:block"
                />
              )}
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
