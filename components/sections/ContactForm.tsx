'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactForm() {
  const t = useTranslations('contact.form');
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', org: '', message: '' });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setForm({ name: '', email: '', org: '', message: '' });
        setStatus('success');
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const inputClass =
    'w-full bg-white border border-gray-border rounded-lg px-4 py-3 text-navy placeholder-gray-steel focus:outline-none focus:border-blue-brand transition-colors text-sm';
  const labelClass =
    'block font-mono text-xs tracking-widest uppercase text-gray-steel mb-2';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>{t('name')}</label>
          <input
            id="name" name="name" type="text" required
            value={form.name} onChange={handleChange} className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>{t('email')}</label>
          <input
            id="email" name="email" type="email" required
            value={form.email} onChange={handleChange} className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="org" className={labelClass}>{t('org')}</label>
        <input
          id="org" name="org" type="text"
          value={form.org} onChange={handleChange} className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>{t('message')}</label>
        <textarea
          id="message" name="message" required rows={6}
          value={form.message} onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        aria-busy={status === 'loading'}
        className="w-full bg-blue-brand hover:bg-blue-bright disabled:opacity-60 text-white font-semibold py-4 rounded-lg transition-all duration-200 hover:scale-[1.01] disabled:scale-100"
      >
        {status === 'loading' ? t('sending') : t('submit')}
      </button>

      {/* Always in DOM so screen readers register the live region */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {status === 'success' && t('success')}
        {status === 'error' && t('error')}
      </div>

      <AnimatePresence>
        {status === 'success' && (
          <motion.p
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center text-blue-brand font-medium text-sm"
          >
            ✓ {t('success')}
          </motion.p>
        )}
        {status === 'error' && (
          <motion.p
            key="error"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center text-red-500 text-sm"
          >
            {t('error')}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
