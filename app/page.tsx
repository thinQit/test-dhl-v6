export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import ServicesGrid from '@/components/ServicesGrid'
import AboutSplit from '@/components/AboutSplit'
import TeamGrid from '@/components/TeamGrid'
import TestimonialsGrid from '@/components/TestimonialsGrid'
import CaseStudiesGrid from '@/components/CaseStudiesGrid'
import CTABanner from '@/components/CTABanner'
import ContactSection from '@/components/ContactSection'
import ScrollReveal from '@/components/ScrollReveal'

export default function HomePage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="Express shipping built for businesses that can’t wait"
          subtitle="DHL Express helps you ship internationally with predictable transit times, proactive tracking, and customs expertise—so your customers get updates, not excuses."
          primaryCta={{ label: 'Track a shipment', href: '/tracking' }}
          secondaryCta={{ label: 'Get a quote', href: '/pricing' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576862/site-images/corporate/159839.jpg"
        />
      </div>

      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-muted">
          <ServicesGrid />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-background">
          <AboutSplit />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-muted">
          <TeamGrid />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-background">
          <TestimonialsGrid />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-muted">
          <CaseStudiesGrid />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-background">
          <CTABanner />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-muted">
          <ContactSection />
        </section>
      </ScrollReveal>
    </main>
  )
}
