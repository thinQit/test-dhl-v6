export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import AboutSplit from '@/components/AboutSplit'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="About DHL Express Business shipping"
          subtitle="A modern logistics experience: fast international delivery, clear tracking milestones, and customs-ready guidance for business shippers."
          primaryCta={{ label: 'Explore services', href: '/services' }}
          secondaryCta={{ label: 'Contact', href: '/contact' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576884/site-images/corporate/10347510.jpg"
        />
      </div>
      <ScrollReveal>
        <section className="animate-fade-in-up py-20 md:py-24 bg-muted">
          <AboutSplit />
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
