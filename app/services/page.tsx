export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import ServicesGrid from '@/components/ServicesGrid'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function ServicesPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="Services for urgent international shipping"
          subtitle="Choose the right balance of speed, cost, and handling—then standardize it across your lanes."
          primaryCta={{ label: 'Get a quote', href: '/pricing' }}
          secondaryCta={{ label: 'Track a shipment', href: '/tracking' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576866/site-images/corporate/12944978.jpg"
        />
      </div>
      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-muted">
          <ServicesGrid />
        </section>
      </ScrollReveal>
      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-background">
          <CTABanner />
        </section>
      </ScrollReveal>
    </main>
  )
}
