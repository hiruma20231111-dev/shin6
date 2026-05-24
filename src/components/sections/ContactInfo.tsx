import { AdvisorIllustration } from '@/components/illustrations/AdvisorIllustration';
import { ContactForm } from '@/components/ui/ContactForm';
import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeader } from '@/components/sections/SectionHeader';
import type { ProfessionContent } from '@/types/profession';

export function ContactInfo({ content }: { content: ProfessionContent }) {
  const { office, representativeName, representativeTitle, label, fullLabel } = content;

  return (
    <section id="contact" className="bg-primary py-20 text-white md:py-28">
      <div className="mx-auto max-w-content px-6">
        <FadeIn>
          <div className="text-center">
            <p className="flex items-center justify-center gap-3 text-xs tracking-[0.24em] text-white/70 uppercase">
              <span className="h-px w-8 bg-white/40" />
              Contact &amp; Office
              <span className="h-px w-8 bg-white/40" />
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
              {label}のことなら、まずはお気軽にご相談ください
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/80 md:text-base">
              初回相談は無料です。フォーム・お電話・メールいずれの方法でも承ります。
            </p>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-10 md:mt-16 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
          <FadeIn className="space-y-8">
            <div className="rounded-xl border border-white/15 bg-white/[0.04] p-7 backdrop-blur md:p-9">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-full bg-white/10">
                  <AdvisorIllustration className="h-full w-full" />
                </div>
                <div>
                  <p className="font-serif text-lg">{representativeName}</p>
                  <p className="mt-1 text-xs text-white/70">{representativeTitle}</p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-white/80">
                {fullLabel}として、お客様の事業フェーズに合わせた最適な支援をお約束します。
                まずは現状の課題を、率直にお聞かせください。
              </p>
            </div>

            <dl className="space-y-5 text-sm">
              <ContactRow label="事務所名" value={office.name} />
              <ContactRow label="所在地" value={office.address} />
              <ContactRow label="電話番号" value={office.tel} />
              <ContactRow label="受付時間" value={`${office.hours}（定休日：${office.closed}）`} />
              <ContactRow label="メール" value={office.email} />
            </dl>
          </FadeIn>

          <FadeIn className="rounded-xl bg-white p-7 text-ink md:p-10">
            <h3 className="font-serif text-2xl text-ink">お問い合わせフォーム</h3>
            <p className="mt-2 text-sm text-ink-soft">
              下記フォームに必要事項をご記入のうえ送信してください。2営業日以内にご返信します。
            </p>
            <div className="mt-7">
              <ContactForm professionLabel={label} />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-4 border-b border-white/10 pb-4 last:border-b-0">
      <dt className="text-xs tracking-wider text-white/60">{label}</dt>
      <dd className="text-sm leading-relaxed text-white/90">{value}</dd>
    </div>
  );
}
