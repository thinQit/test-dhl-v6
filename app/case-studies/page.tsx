export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import CaseStudiesGrid from '@/components/CaseStudiesGrid'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function CaseStudiesPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="Case studies that prove the process"
          subtitle="See how teams improve delivery predictability, reduce exceptions, and build customer trust with better visibility."
          primaryCta={{ label: 'Request a quote', href: '/contact' }}
          secondaryCta={{ label: 'Explore services', href: '/services' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576884/site-images/corporate/12703092.jpg"
        />
      </div>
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
    </main>
  )
}
