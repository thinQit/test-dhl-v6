export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import PricingTiers from '@/components/PricingTiers'
import FAQAccordion from '@/components/FAQAccordion'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function PricingPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="Transparent pricing for business shipping"
          subtitle="Estimate costs by shipment type and volume. For negotiated rates and lane-based pricing, request a business quote."
          primaryCta={{ label: 'Request business quote', href: '/contact' }}
          secondaryCta={{ label: 'Track a shipment', href: '/tracking' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576879/site-images/corporate/16585156.jpg"
        />
      </div>
      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-muted">
          <PricingTiers />
        </section>
      </ScrollReveal>
      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-background">
          <FAQAccordion />
        </section>
      </ScrollReveal>
      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-muted">
          <CTABanner />
        </section>
      </ScrollReveal>
    </main>
  )
}
