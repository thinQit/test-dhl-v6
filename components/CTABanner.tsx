"use client";

import { Button } from '@/components/ui/button'

interface CTABannerProps {
  title?: string
  description?: string
  primaryLabel?: string
  secondaryLabel?: string
}

export default function CTABanner({
  title = 'Ready to Optimize Your Shipping Operations?',
  description = 'Talk to our DHL logistics specialists for a tailored plan covering speed, compliance, and cost control.',
  primaryLabel = 'Book Consultation',
  secondaryLabel = 'View Service Guide',
}: Partial<CTABannerProps>) {
  return (
    <section className="bg-[#333333] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-[#333333] p-8 ring-1 ring-white/20 md:p-12">
          <div className="pointer-events-none absolute -left-8 -top-8 h-36 w-36 rounded-full bg-[#FFCC00]/25" />
          <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-[#FFCC00]/20" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h3 className="font-[Inter] text-3xl font-bold text-white">{title}</h3>
              <p className="mt-3 font-[IBM_Plex_Sans] text-white/85">{description}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button className="rounded-lg bg-[#D40511] text-white hover:bg-[#b1040e]">{primaryLabel}</Button>
              <Button className="rounded-lg border border-[#FFCC00] bg-transparent text-[#FFCC00] hover:bg-[#FFCC00]/10">
                {secondaryLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
