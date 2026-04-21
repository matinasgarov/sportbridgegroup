'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Link, usePathname, useRouter } from '@/i18n/navigation';

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 60);
  });

  function toggleLocale() {
    router.replace(pathname, { locale: locale === 'en' ? 'az' : 'en' });
  }

  const linkClass = `text-sm transition-colors duration-300 ${
    scrolled ? 'text-gray-mid hover:text-blue-brand' : 'text-white/80 hover:text-white'
  }`;

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'frosted border-b border-gray-border' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className={`font-display font-bold text-sm tracking-widest uppercase transition-colors duration-300 ${
              scrolled ? 'text-navy' : 'text-white'
            }`}
          >
            SportBridge Group
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className={linkClass}>{t('about')}</Link>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className={linkClass}>{t('services')}</button>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-border rounded-lg shadow-lg py-2">
                  {([
                    { href: '/services/consulting', key: 'consulting' },
                    { href: '/services/search', key: 'search' },
                    { href: '/services/career', key: 'career' },
                  ] as const).map(({ href, key }) => (
                    <Link
                      key={href}
                      href={href}
                      className="block px-4 py-2 text-sm text-gray-mid hover:bg-blue-accent hover:text-blue-brand transition-colors"
                    >
                      {t(key)}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/contact" className={linkClass}>{t('contact')}</Link>

            <button
              onClick={toggleLocale}
              className={`flex items-center text-xs font-mono rounded overflow-hidden border transition-colors duration-300 ${
                scrolled ? 'border-gray-border' : 'border-white/30'
              }`}
            >
              <span
                className={`px-3 py-1.5 transition-colors duration-200 ${
                  locale === 'en' ? 'bg-blue-brand text-white' : scrolled ? 'text-gray-mid' : 'text-white/80'
                }`}
              >
                EN
              </span>
              <span
                className={`px-3 py-1.5 transition-colors duration-200 ${
                  locale === 'az' ? 'bg-blue-brand text-white' : scrolled ? 'text-gray-mid' : 'text-white/80'
                }`}
              >
                AZ
              </span>
            </button>
          </div>

          <button
            className={`md:hidden transition-colors duration-300 ${scrolled ? 'text-navy' : 'text-white'}`}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </motion.nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-navy flex flex-col items-center justify-center gap-8">
          <button
            className="absolute top-5 right-6 text-white text-2xl"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
          {([
            { href: '/', label: t('home') },
            { href: '/about', label: t('about') },
            { href: '/services', label: t('services') },
            { href: '/contact', label: t('contact') },
          ] as const).map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-white text-2xl font-display font-bold hover:text-blue-bright transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </Link>
          ))}
          <button
            onClick={() => { toggleLocale(); setMobileOpen(false); }}
            className="text-gray-steel font-mono text-sm mt-4"
          >
            Switch to {locale === 'en' ? 'AZ' : 'EN'}
          </button>
        </div>
      )}
    </>
  );
}
