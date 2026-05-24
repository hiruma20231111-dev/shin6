import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeader } from '@/components/sections/SectionHeader';
import type { ProfessionContent } from '@/types/profession';

const FADE_STEP_MS = 100;

export function Strengths({ content }: { content: ProfessionContent }) {
  const { strengths } = content;
  return (
    <section id="strengths" className="bg-primary-soft py-20 md:py-28">
      <div className="mx-auto max-w-content px-6">
        <FadeIn>
          <SectionHeader
            eyebrow="Our Strengths"
            heading={strengths.heading}
            leadCopy={strengths.leadCopy}
          />
        </FadeIn>

        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {strengths.items.map((item, index) => (
            <FadeIn
              key={item.number}
              delay={index * FADE_STEP_MS}
              className="flex flex-col gap-5 rounded-xl border border-white/60 bg-white px-8 py-10 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-4xl text-primary md:text-5xl">{item.number}</span>
                <span className="h-px flex-1 bg-accent/40" />
              </div>
              <h3 className="whitespace-pre-line font-serif text-xl leading-snug text-ink md:text-2xl">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-soft md:text-[15px]">
                {item.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
