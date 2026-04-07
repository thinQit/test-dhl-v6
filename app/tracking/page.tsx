export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import TrackingForm from '@/components/TrackingForm'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function TrackingPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="Track your shipment in seconds"
          subtitle="Enter a tracking number to see the latest shipment milestones, estimated delivery window, and proof of delivery when available."
          primaryCta={{ label: 'Track now', href: '#tracking-form' }}
          secondaryCta={{ label: 'Get a quote', href: '/pricing' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576910/site-images/corporate/1181360.jpg"
        />
      </div>
      <ScrollReveal>
        <section id="tracking-form" className="animate-fade-in-up py-20 md:py-24 bg-muted">
          <TrackingForm />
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
