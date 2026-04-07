'use client';
import { SparklesCore } from '@/components/ui/backgrounds/sparkles';
import { Button } from '@/components/ui/button';

interface CTASparklesProps {
  headline: string;
  description?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  sparkleColor?: string;
}

export default function CTASparkles({
  headline = 'Ready to move your business forward?',
  description = 'Book a focused consultation with our team and get a practical roadmap tailored to your goals.',
  ctaLabel = 'Schedule Consultation',
  ctaHref = '#contact',
  secondaryCtaLabel = 'View Case Studies',
  secondaryCtaHref = '#case-studies',
  sparkleColor = '#FFCC00',
}: Partial<CTASparklesProps>) {
  return (
    <section className="relative flex h-[30rem] w-full flex-col items-center justify-center overflow-hidden rounded-md bg-background">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <SparklesCore id="cta-sparkles" background="transparent" minSize={0.6} maxSize={1.4} particleDensity={80} particleColor={sparkleColor} />
      </div>
      <div className="animate-fade-in-up relative z-10 px-4 text-center">
        <h2 className="text-center text-3xl font-bold text-foreground md:text-5xl lg:text-6xl">{headline}</h2>
        {description && <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground md:text-lg">{description}</p>}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="bg-primary px-8 py-6 text-lg text-primary-foreground transition-all duration-200 hover:scale-105 hover:bg-primary/90" asChild>
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
          {secondaryCtaLabel && secondaryCtaHref && (
            <Button
              variant="outline"
              size="lg"
              className="border-primary px-8 py-6 text-lg text-foreground transition-all duration-200 hover:scale-105 hover:bg-accent"
              asChild
            >
              <a href={secondaryCtaHref}>{secondaryCtaLabel}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
