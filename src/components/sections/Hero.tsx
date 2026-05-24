import { CountUp } from '@/components/ui/CountUp';
import { HeroIllustration } from '@/components/illustrations/HeroIllustration';
import type { ProfessionContent } from '@/types/profession';

type HeroProps = {
  content: ProfessionContent;
};

export function Hero({ content }: HeroProps) {
  const { hero, label, fullLabel, labelEn } = content;

  return (
    <section className="relative overflow-hidden bg-paper">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 80% at 70% 20%, var(--color-primary-soft) 0%, transparent 60%)',
        }}
      />
      <div className="mx-auto grid max-w-content gap-12 px-6 pb-20 pt-16 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:pt-24 lg:pb-28">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-white/80 px-4 py-1.5 text-xs tracking-wider text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {hero.urgencyBadge}
          </span>
          <h1 className="mt-6 whitespace-pre-line font-serif text-4xl leading-[1.35] tracking-tight text-ink md:text-5xl md:leading-[1.3] lg:text-[3.5rem]">
            {hero.headline}
          </h1>
          <p className="mt-6 text-base font-medium leading-relaxed text-primary md:text-lg">
            {hero.highlight}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft md:text-base">
            {hero.description}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-4 text-sm font-medium tracking-wide text-white shadow-sm transition-colors hover:bg-primary-dark md:text-base"
            >
              {hero.ctaPrimary}
              <span aria-hidden>→</span>
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-primary/40 bg-white px-7 py-4 text-sm font-medium tracking-wide text-primary transition-colors hover:border-primary hover:bg-primary-soft md:text-base"
            >
              {hero.ctaSecondary}
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-line pt-8 md:gap-6">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="min-w-0">
                <dt className="text-xs text-ink-mute md:text-sm">{stat.label}</dt>
                <dd className="mt-2 font-serif text-2xl text-primary md:text-3xl lg:text-4xl">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute -left-4 top-4 hidden h-full w-full rounded-2xl border border-primary/15 md:block" />
          <div className="relative w-full max-w-[440px]">
            <HeroIllustration className="h-auto w-full" />
            <div className="absolute -bottom-6 left-4 right-4 rounded-lg border border-line bg-white/95 px-5 py-4 shadow-sm backdrop-blur md:left-8 md:right-8">
              <p className="text-[11px] tracking-[0.18em] text-ink-mute">{labelEn.toUpperCase()}</p>
              <p className="mt-1 font-serif text-base text-ink md:text-lg">
                {fullLabel}として、{label}のお悩みを解決します
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
