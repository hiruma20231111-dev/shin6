import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { HandshakeIllustration } from '@/components/illustrations/HandshakeIllustration';
import type { ProfessionContent } from '@/types/profession';

const FADE_STEP_MS = 90;

export function Testimonials({ content }: { content: ProfessionContent }) {
  const { testimonials } = content;
  return (
    <section id="testimonials" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-content px-6">
        <FadeIn>
          <SectionHeader
            eyebrow="Voices"
            heading={testimonials.heading}
            leadCopy={testimonials.leadCopy}
          />
        </FadeIn>

        <FadeIn className="mt-12 hidden md:mt-14 md:block">
          <HandshakeIllustration className="mx-auto h-32 w-auto opacity-90" />
        </FadeIn>

        <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3 md:gap-7">
          {testimonials.items.map((item, index) => (
            <FadeIn
              key={item.name}
              delay={index * FADE_STEP_MS}
              className="flex h-full flex-col gap-4 rounded-xl border border-line bg-paper px-7 py-8"
            >
              <span aria-hidden className="font-serif text-5xl leading-none text-accent">
                &ldquo;
              </span>
              <p className="text-sm leading-relaxed text-ink md:text-[15px]">{item.comment}</p>
              <div className="mt-auto border-t border-line pt-4">
                <p className="font-serif text-base text-primary">{item.name}</p>
                <p className="mt-1 text-xs text-ink-mute">{item.business}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
