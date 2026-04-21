import { useTranslations } from 'next-intl';
import PageHero from '@/components/layout/PageHero';
import ServiceDetail from '@/components/sections/ServiceDetail';

export default function ConsultingPage() {
  const t = useTranslations('consulting_page');
  const ts = useTranslations('services');
  const rawFor = t.raw('for_items');
  const rawDo = t.raw('do_items');
  const forItems = Array.isArray(rawFor) ? (rawFor as string[]) : [];
  const doItems = Array.isArray(rawDo) ? (rawDo as string[]) : [];
  return (
    <>
      <PageHero title={t('hero_title')} subtitle={t('hero_subtitle')} />
      <ServiceDetail
        tagline={ts('consulting.tagline')}
        forTitle={t('for_title')}
        forItems={forItems}
        doTitle={t('do_title')}
        doItems={doItems}
        cta={t('cta')}
      />
    </>
  );
}
