import { Link } from '@/i18n/navigation';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface ServiceDetailProps {
  tagline: string;
  forTitle: string;
  forItems: string[];
  doTitle: string;
  doItems: string[];
  cta: string;
  ctaHref?: string;
}

export default function ServiceDetail({
  tagline, forTitle, forItems, doTitle, doItems, cta, ctaHref = '/contact',
}: ServiceDetailProps) {
  return (
    <>
      <section className="bg-blue-accent py-16 px-6">
        <AnimatedSection className="max-w-3xl mx-auto text-center">
          <blockquote className="font-display text-2xl md:text-3xl font-bold text-navy italic leading-snug">
            &ldquo;{tagline}&rdquo;
          </blockquote>
        </AnimatedSection>
      </section>

      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16">
          <AnimatedSection>
            <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-6">
              {forTitle}
            </p>
            <ul className="space-y-3">
              {forItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-mid">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-brand flex-shrink-0 mt-2" />
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <p className="font-mono text-blue-brand text-xs tracking-widest uppercase mb-6">
              {doTitle}
            </p>
            <ul className="space-y-3">
              {doItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-mid">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-bright flex-shrink-0 mt-2" />
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-navy py-20 px-6">
        <AnimatedSection className="max-w-xl mx-auto text-center">
          <Link
            href={ctaHref}
            className="inline-block bg-blue-brand hover:bg-blue-bright text-white font-semibold px-10 py-5 rounded-lg text-lg transition-all duration-200 hover:scale-[1.02]"
          >
            {cta} →
          </Link>
        </AnimatedSection>
      </section>
    </>
  );
}
