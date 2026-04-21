import { useTranslations } from 'next-intl';
import PageHero from '@/components/layout/PageHero';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function AboutPage() {
  const t = useTranslations('about');
  const tm = useTranslations('mission');
  const rawValues = t.raw('values');
  const values = Array.isArray(rawValues)
    ? (rawValues as Array<{ title: string; description: string }>)
    : [];

  return (
    <>
      <PageHero title={t('hero_title')} subtitle={t('hero_subtitle')} />

      <section className="bg-white py-20 px-6">
        <AnimatedSection className="max-w-3xl mx-auto">
          <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-4">
            {t('story_title')}
          </p>
          <p className="text-gray-mid text-lg leading-relaxed">{t('story_body')}</p>
        </AnimatedSection>
      </section>

      <section className="bg-gray-off py-20 px-6">
        <AnimatedSection className="max-w-3xl mx-auto text-center">
          <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-4">
            {t('mission_title')}
          </p>
          <blockquote className="font-display text-2xl md:text-3xl font-bold text-navy italic leading-snug">
            &ldquo;{tm('quote')}&rdquo;
          </blockquote>
        </AnimatedSection>
      </section>

      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="font-mono text-blue-brand text-xs tracking-widest uppercase">
              {t('values_title')}
            </p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.1}>
                <div className="border-l-2 border-blue-brand pl-6">
                  <h3 className="font-display text-lg font-bold text-navy mb-2">{value.title}</h3>
                  <p className="text-gray-mid text-sm leading-relaxed">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 px-6">
        <AnimatedSection className="max-w-3xl mx-auto text-center">
          <p className="font-mono text-blue-bright text-xs tracking-widest uppercase mb-4">
            {t('team_title')}
          </p>
          <p className="text-gray-steel">{t('team_placeholder')}</p>
        </AnimatedSection>
      </section>
    </>
  );
}
