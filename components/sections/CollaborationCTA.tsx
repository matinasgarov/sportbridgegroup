import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function CollaborationCTA() {
  const t = useTranslations('collaboration');

  return (
    <section className="bg-blue-accent py-24 px-6">
      <AnimatedSection className="max-w-3xl mx-auto text-center">
        <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-4">
          {t('eyebrow')}
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-extrabold text-navy mb-6">
          {t('title')}
        </h2>
        <p className="text-gray-mid text-lg leading-relaxed mb-12">
          {t('description')}
        </p>
        <Link
          href="/contact"
          className="inline-block bg-blue-brand hover:bg-blue-bright text-white font-semibold px-10 py-5 rounded-lg text-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          {t('cta')} →
        </Link>
      </AnimatedSection>
    </section>
  );
}
