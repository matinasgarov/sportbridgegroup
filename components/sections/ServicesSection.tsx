import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import AnimatedSection from '@/components/ui/AnimatedSection';

const SERVICE_ICONS = ['🧭', '🔍', '📈'] as const;
const SERVICE_KEYS = ['consulting', 'search', 'career'] as const;
const SERVICE_HREFS = ['/services/consulting', '/services/search', '/services/career'] as const;

export default function ServicesSection() {
  const t = useTranslations('services');

  return (
    <section className="bg-gray-off py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-4">
            What We Do
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-navy">
            {t('title')}
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICE_KEYS.map((key, i) => (
            <AnimatedSection key={key} delay={i * 0.1}>
              <div className="bg-white rounded-xl p-8 h-full flex flex-col border border-gray-border hover:shadow-lg hover:border-l-4 hover:border-l-blue-brand transition-all duration-300 group">
                <span className="text-3xl mb-6">{SERVICE_ICONS[i]}</span>
                <h3 className="font-display text-xl font-bold text-navy mb-4 group-hover:text-blue-brand transition-colors">
                  {t(`${key}.title`)}
                </h3>
                <p className="text-gray-mid text-sm leading-relaxed flex-1 mb-6">
                  {t(`${key}.description`)}
                </p>
                <p className="text-blue-brand text-sm italic font-medium mb-6">
                  "{t(`${key}.tagline`)}"
                </p>
                <Link
                  href={SERVICE_HREFS[i]}
                  className="text-blue-brand text-sm font-semibold hover:text-blue-bright transition-colors mt-auto"
                >
                  {t(`${key}.learn_more`)} →
                </Link>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
