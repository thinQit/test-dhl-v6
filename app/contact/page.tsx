export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import ContactSection from '@/components/ContactSection'
import ScrollReveal from '@/components/ScrollReveal'

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="Talk to DHL Express about business shipping"
          subtitle="Get help choosing service levels, preparing customs documentation, and setting up pickups for your team."
          primaryCta={{ label: 'Send an inquiry', href: '#contact-form' }}
          secondaryCta={{ label: 'Get pricing', href: '/pricing' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576912/site-images/corporate/10384120.jpg"
        />
      </div>
      <ScrollReveal>
        <section id="contact-form" className="animate-fade-in-up py-20 md:py-24 bg-muted">
          <ContactSection />
        </section>
      </ScrollReveal>
    </main>
  )
}
