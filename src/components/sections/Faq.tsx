import { AccordionItem } from '@/components/ui/Accordion';
import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeader } from '@/components/sections/SectionHeader';
import type { ProfessionContent } from '@/types/profession';

export function Faq({ content }: { content: ProfessionContent }) {
  const { faq } = content;
  return (
    <section id="faq" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-content px-6">
        <FadeIn>
          <SectionHeader eyebrow="FAQ" heading={faq.heading} leadCopy={faq.leadCopy} />
        </FadeIn>

        <FadeIn className="mx-auto mt-12 max-w-3xl rounded-xl border border-line bg-white px-6 py-2 md:mt-16 md:px-10">
          {faq.items.map((item) => (
            <AccordionItem key={item.question} question={item.question}>
              {item.answer}
            </AccordionItem>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
