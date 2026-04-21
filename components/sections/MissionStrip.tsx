import { useTranslations } from 'next-intl';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function MissionStrip() {
  const t = useTranslations('mission');

  return (
    <section className="bg-white py-24 px-6">
      <AnimatedSection className="max-w-4xl mx-auto text-center">
        <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-6">
          Our Mission
        </p>
        <blockquote className="font-display text-2xl md:text-4xl font-bold text-navy italic leading-snug mb-8">
          "{t('quote')}"
        </blockquote>
        <p className="text-gray-steel text-sm tracking-wide">{t('caption')}</p>
      </AnimatedSection>
    </section>
  );
}
