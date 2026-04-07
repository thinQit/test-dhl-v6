'use client'

import { ArrowRight, Globe, Package, Plane, ShieldCheck, Timer, Truck } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface ServiceItem {
  title: string
  description: string
  highlight: string
  icon: string
}

interface ServicesGridProps {
  title?: string
  subtitle?: string
  services?: ServiceItem[]
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Plane,
  Truck,
  Package,
  Globe,
  ShieldCheck,
  Timer,
}

export default function ServicesGrid({
  title = 'Logistics Services Built for Global Business',
  subtitle = 'From urgent parcels to enterprise freight, DHL Express delivers speed, visibility, and reliability.',
  services = [
    { title: 'Express Worldwide', description: 'Door-to-door international express delivery with end-to-end tracking.', highlight: 'Next-day lanes available', icon: 'Plane' },
    { title: 'Domestic Priority', description: 'Fast and secure domestic shipping for business-critical documents and parcels.', highlight: 'Time-definite delivery', icon: 'Truck' },
    { title: 'E-commerce Fulfillment', description: 'Scalable parcel handling and dispatch for fast-growing online brands.', highlight: 'API-ready operations', icon: 'Package' },
    { title: 'Customs Brokerage', description: 'Streamlined clearance support with documentation guidance for global trade.', highlight: 'Compliance-first approach', icon: 'Globe' },
    { title: 'Secure Shipments', description: 'Enhanced handling for high-value and sensitive items across transport stages.', highlight: 'Tamper-aware checkpoints', icon: 'ShieldCheck' },
    { title: 'Same-Day Critical', description: 'Urgent shipment options coordinated for operational emergencies.', highlight: 'Rapid dispatch windows', icon: 'Timer' },
  ],
}: Partial<ServicesGridProps>) {
  return (
    <section id="services" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-[Inter] text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>
          <p className="mt-4 font-[IBM_Plex_Sans] text-[#333333]/80">{subtitle}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Package
            return (
              <Card
                key={service.title}
                className={cn(
                  'group rounded-xl border border-border bg-card p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md'
                )}
              >
                <div className="mb-4 inline-flex rounded-lg bg-[#FFCC00]/30 p-3">
                  <Icon className="h-6 w-6 text-[#D40511]" />
                </div>
                <h3 className="font-[Inter] text-xl font-semibold text-[#333333]">{service.title}</h3>
                <p className="mt-2 font-[IBM_Plex_Sans] text-sm text-[#333333]/80">{service.description}</p>
                <p className="mt-4 text-sm font-medium text-[#D40511]">{service.highlight}</p>
                <div className="mt-5 flex items-center text-sm font-medium text-[#333333]">
                  Learn more <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
