import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function Footer() {
  const t = useTranslations('footer');
  const tn = useTranslations('nav');

  return (
    <footer className="bg-navy text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-8 border-b border-navy-light">
          <span className="font-display font-bold text-sm tracking-widest uppercase">
            SportBridge Group
          </span>
          <nav className="flex flex-wrap gap-6">
            {([
              { href: '/about', key: 'about' },
              { href: '/services', key: 'services' },
              { href: '/contact', key: 'contact' },
            ] as const).map(({ href, key }) => (
              <Link
                key={href}
                href={href}
                className="text-gray-steel text-sm hover:text-white transition-colors"
              >
                {tn(key)}
              </Link>
            ))}
          </nav>
          <a
            href="https://linkedin.com/company/sportbridgegroup"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-steel text-sm hover:text-white transition-colors"
          >
            {t('linkedin')}
          </a>
        </div>
        <div className="pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 text-gray-steel text-xs">
          <span>{t('address')}</span>
          <span>{t('tagline')}</span>
        </div>
      </div>
    </footer>
  );
}
