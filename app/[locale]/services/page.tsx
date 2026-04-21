import { useTranslations } from 'next-intl';
import PageHero from '@/components/layout/PageHero';
import ServicesSection from '@/components/sections/ServicesSection';

export default function ServicesPage() {
  const t = useTranslations('services_overview');
  return (
    <>
      <PageHero title={t('hero_title')} subtitle={t('hero_subtitle')} />
      <ServicesSection />
    </>
  );
}
