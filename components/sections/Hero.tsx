'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { fadeInUp, staggerContainer } from '@/lib/motion';

export default function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="relative min-h-screen bg-navy flex items-center overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 50%, rgba(26,79,191,0.25) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 80% 20%, rgba(46,111,232,0.15) 0%, transparent 60%),
            #0B1120
          `,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.p
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="font-mono text-blue-bright text-xs tracking-widest uppercase mb-6"
          >
            SportBridge Group
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            transition={{ duration: 0.7 }}
            className="font-display text-5xl md:text-7xl font-extrabold text-white leading-[1.05] mb-8"
          >
            {t('headline')}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="text-gray-steel text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
          >
            {t('subheadline')}
          </motion.p>

          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/services"
              className="bg-blue-brand hover:bg-blue-bright text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              {t('cta_services')}
            </Link>
            <Link
              href="/contact"
              className="border border-gray-steel text-gray-border hover:border-white hover:text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200"
            >
              {t('cta_connect')}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent pointer-events-none" />
    </section>
  );
}
