"use client";

import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

interface Tier {
  name: string
  price: string
  description: string
  features: string[]
  highlighted?: boolean
}

interface PricingTiersProps {
  title?: string
  tiers?: Tier[]
  addons?: { name: string; price: string }[]
}

export default function PricingTiers({
  title = 'Transparent Business Pricing',
  tiers = [
    { name: 'Starter', price: '€39/mo', description: 'For small teams shipping up to 100 parcels monthly.', features: ['Standard support', 'Basic tracking', 'Domestic priority'] },
    { name: 'Business', price: '€129/mo', description: 'For scaling businesses with international needs.', features: ['Priority support', 'Global shipping lanes', 'Customs assistance', 'Advanced reporting'], highlighted: true },
    { name: 'Enterprise', price: 'Custom', description: 'For high-volume logistics programs and dedicated operations.', features: ['Dedicated success manager', 'SLA-backed workflows', 'API and integration support'] },
  ],
  addons = [
    { name: 'Insurance Extension', price: 'from €8/shipment' },
    { name: 'Temperature-Control Handling', price: 'from €15/shipment' },
    { name: 'Saturday Delivery', price: 'from €12/shipment' },
  ],
}: Partial<PricingTiersProps>) {
  return (
    <section id="pricing" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 text-center font-[Inter] text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={'rounded-xl p-6 ' + (tier.highlighted ? 'border-[#D40511] shadow-md ring-2 ring-[#D40511]/20' : '')}
            >
              <p className="font-semibold text-[#333333]">{tier.name}</p>
              <p className="mt-2 font-[Inter] text-3xl font-bold text-[#D40511]">{tier.price}</p>
              <p className="mt-2 text-sm text-[#333333]/80">{tier.description}</p>
              <Separator className="my-4" />
              <ul className="space-y-2">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#333333]">
                    <Check className="h-4 w-4 text-[#D40511]" /> {f}
                  </li>
                ))}
              </ul>
              <Button className="mt-6 w-full rounded-lg bg-[#333333] text-white hover:bg-black">Choose Plan</Button>
            </Card>
          ))}
        </div>

        <Card className="mt-8 rounded-xl p-6">
          <h3 className="font-[Inter] text-xl font-semibold text-[#333333]">Add-on Services</h3>
          <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            {addons.map((addon) => (
              <li key={addon.name} className="rounded-lg bg-[#F5F5F5] px-4 py-3 text-sm text-[#333333]">
                {addon.name} <span className="font-semibold text-[#D40511]">({addon.price})</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </section>
  )
}
