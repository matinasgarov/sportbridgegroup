import AnimatedSection from '@/components/ui/AnimatedSection';

interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <>
      {/* pt-32 clears the fixed h-16 Navbar (layout adds pt-16) plus adds breathing room */}
      <section className="bg-navy pt-32 pb-20 px-6" aria-label={title}>
        <AnimatedSection className="max-w-4xl mx-auto">
          <h1 className="font-display text-5xl md:text-6xl font-extrabold text-white mb-6">
            {title}
          </h1>
          {subtitle && (
            <p className="text-gray-steel text-xl leading-relaxed max-w-2xl">{subtitle}</p>
          )}
        </AnimatedSection>
      </section>
    </>
  );
}
