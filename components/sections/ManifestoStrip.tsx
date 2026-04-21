'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/motion';

export default function ManifestoStrip() {
  const t = useTranslations('manifesto');
  const lines = t.raw('lines') as string[];

  return (
    <section className="bg-navy py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {lines.map((line, i) => (
          <motion.p
            key={line}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            // Index 1 is intentionally highlighted; reordering the translation array will change which line is visually emphasized.
            className={`font-display font-bold leading-tight mb-8 last:mb-0 ${
              i === 1
                ? 'text-blue-bright text-3xl md:text-5xl'
                : 'text-white text-2xl md:text-4xl'
            }`}
          >
            &ldquo;{line}&rdquo;
          </motion.p>
        ))}
      </div>
    </section>
  );
}
