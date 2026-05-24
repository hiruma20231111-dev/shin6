import { ContactInfo } from '@/components/sections/ContactInfo';
import { Faq } from '@/components/sections/Faq';
import { Flow } from '@/components/sections/Flow';
import { Hero } from '@/components/sections/Hero';
import { Pricing } from '@/components/sections/Pricing';
import { Problems } from '@/components/sections/Problems';
import { Services } from '@/components/sections/Services';
import { Strengths } from '@/components/sections/Strengths';
import { Testimonials } from '@/components/sections/Testimonials';
import type { ProfessionContent } from '@/types/profession';

/**
 * 士業ごとに独立したセクションツリーを構成する。
 * 親側で key を切り替えて再マウントするため、IntersectionObserver等は
 * 各セクション内でクリーンアップされる前提（FadeIn / CountUp 参照）。
 */
export function ProfessionLanding({ content }: { content: ProfessionContent }) {
  return (
    <div
      id={`profession-panel-${content.id}`}
      role="tabpanel"
      aria-label={`${content.label}向けのランディングページ`}
    >
      <Hero content={content} />
      <Problems content={content} />
      <Strengths content={content} />
      <Services content={content} />
      <Pricing content={content} />
      <Flow content={content} />
      <Testimonials content={content} />
      <Faq content={content} />
      <ContactInfo content={content} />
    </div>
  );
}
