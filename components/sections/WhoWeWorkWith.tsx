import { useTranslations } from 'next-intl';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function WhoWeWorkWith() {
  const t = useTranslations('who');
  const rawOrg = t.raw('organizations.items');
  const rawInd = t.raw('individuals.items');
  const orgItems = Array.isArray(rawOrg) ? (rawOrg as string[]) : [];
  const indItems = Array.isArray(rawInd) ? (rawInd as string[]) : [];

  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-4">
            {t('eyebrow')}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-navy">
            {t('title')}
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <AnimatedSection>
            <h3 className="font-display text-xl font-bold text-navy mb-6 pb-3 border-b border-gray-border">
              {t('organizations.title')}
            </h3>
            <ul className="space-y-3">
              {orgItems.map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-mid">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-brand flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h3 className="font-display text-xl font-bold text-navy mb-6 pb-3 border-b border-gray-border">
              {t('individuals.title')}
            </h3>
            <ul className="space-y-3">
              {indItems.map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-mid">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-bright flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
