import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { ConsultationIllustration } from '@/components/illustrations/ConsultationIllustration';
import type { ProfessionContent } from '@/types/profession';

const FADE_STEP_MS = 100;

export function Services({ content }: { content: ProfessionContent }) {
  const { services } = content;
  return (
    <section id="services" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-content px-6">
        <FadeIn>
          <SectionHeader
            eyebrow="Services"
            heading={services.heading}
            leadCopy={services.leadCopy}
          />
        </FadeIn>

        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-3 md:gap-7">
          {services.items.map((item, index) => (
            <FadeIn
              key={item.title}
              delay={index * FADE_STEP_MS}
              className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white"
            >
              <ConsultationIllustration className="h-40 w-full" />
              <div className="flex flex-1 flex-col gap-4 p-7">
                <h3 className="font-serif text-xl text-ink md:text-2xl">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{item.description}</p>
                <ul className="mt-auto space-y-2 border-t border-line pt-4">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-ink">
                      <span
                        aria-hidden
                        className="mt-1.5 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
