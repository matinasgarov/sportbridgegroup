import { useTranslations } from 'next-intl';
import PageHero from '@/components/layout/PageHero';
import ContactForm from '@/components/sections/ContactForm';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function ContactPage() {
  const t = useTranslations('contact');

  return (
    <>
      <PageHero title={t('hero_title')} subtitle={t('hero_subtitle')} />

      {/* Info strip */}
      <div className="bg-navy px-6 py-4">
        <div className="max-w-4xl mx-auto flex flex-wrap gap-8 text-sm text-gray-steel">
          <span><span aria-hidden="true">📍</span> {t('address')}</span>
          <a
            href="https://linkedin.com/company/sportbridgegroup"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SportBridge Group on LinkedIn"
            className="hover:text-white transition-colors"
          >
            <span aria-hidden="true">🔗</span> LinkedIn
          </a>
          <a
            href="https://sportbridgegroup.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            <span aria-hidden="true">🌐</span> sportbridgegroup.com
          </a>
        </div>
      </div>

      {/* Form */}
      <section className="bg-gray-off py-20 px-6">
        <AnimatedSection className="max-w-2xl mx-auto">
          <ContactForm />
        </AnimatedSection>
      </section>
    </>
  );
}
