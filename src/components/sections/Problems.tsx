import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeader } from '@/components/sections/SectionHeader';
import type { ProfessionContent } from '@/types/profession';

const FADE_STEP_MS = 80;

export function Problems({ content }: { content: ProfessionContent }) {
  const { problems } = content;
  return (
    <section id="problems" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-content px-6">
        <FadeIn>
          <SectionHeader
            eyebrow="Worries"
            heading={problems.heading}
            leadCopy={problems.leadCopy}
          />
        </FadeIn>

        <ul className="mt-14 grid gap-5 md:mt-16 md:grid-cols-2 md:gap-6">
          {problems.items.map((item, index) => (
            <FadeIn
              key={item.title}
              as="li"
              delay={index * FADE_STEP_MS}
              className="group relative flex flex-col gap-3 rounded-lg border border-line bg-paper px-6 py-7 transition-colors hover:border-primary/40 md:px-8 md:py-9"
            >
              <span className="absolute right-6 top-6 font-serif text-3xl text-primary-light/50">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="whitespace-pre-line pr-12 font-serif text-lg leading-snug text-ink md:text-xl">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-soft md:text-[15px]">
                {item.description}
              </p>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
