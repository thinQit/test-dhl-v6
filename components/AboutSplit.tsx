"use client";

import Image from 'next/image'
import { Clock3, MapPin } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface AboutSplitProps {
  heading?: string
  description?: string
  imageSrc?: string
}

export default function AboutSplit({
  heading = 'Delivering Confidence Across Every Mile',
  description = 'DHL Express helps businesses move goods with speed, transparency, and operational discipline. Our mission is to simplify global shipping so teams can focus on growth while we handle route planning, customs support, and last-mile precision.',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576862/site-images/corporate/159839.jpg',
}: Partial<AboutSplitProps>) {
  return (
    <section id="about" className="bg-[#F5F5F5] py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-6">
        <div className="relative overflow-hidden rounded-xl">
          <Image src={imageSrc} alt="DHL logistics team meeting" width={1200} height={800} unoptimized className="h-full w-full object-cover" />
        </div>
        <div className="space-y-6">
          <h2 className="font-[Inter] text-3xl font-bold text-[#333333] md:text-4xl">{heading}</h2>
          <p className="font-[IBM_Plex_Sans] text-[#333333]/85">{description}</p>

          <div className="grid grid-cols-3 gap-4">
            <Card className="rounded-xl p-4 text-center">
              <p className="font-[Inter] text-2xl font-bold text-[#D40511]">220+</p>
              <p className="text-xs text-[#333333]/75">Countries Served</p>
            </Card>
            <Card className="rounded-xl p-4 text-center">
              <p className="font-[Inter] text-2xl font-bold text-[#D40511]">98.7%</p>
              <p className="text-xs text-[#333333]/75">On-Time Delivery</p>
            </Card>
            <Card className="rounded-xl p-4 text-center">
              <p className="font-[Inter] text-2xl font-bold text-[#D40511]">24/7</p>
              <p className="text-xs text-[#333333]/75">Tracking Access</p>
            </Card>
          </div>

          <Card className="rounded-xl p-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-[#D40511]" />
              <div>
                <p className="font-medium text-[#333333]">Global HQ Coordination Desk</p>
                <p className="text-sm text-[#333333]/80">Fritz-Erler-Str. 5, 53113 Bonn, Germany</p>
              </div>
            </div>
            <div className="mt-4 flex items-start gap-3">
              <Clock3 className="mt-1 h-5 w-5 text-[#D40511]" />
              <div>
                <p className="font-medium text-[#333333]">Operating Hours</p>
                <p className="text-sm text-[#333333]/80">Mon-Fri: 08:00 - 20:00 | Sat: 09:00 - 14:00</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
