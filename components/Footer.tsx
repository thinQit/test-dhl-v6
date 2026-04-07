"use client";

import Link from 'next/link'
import { Separator } from '@/components/ui/separator'

interface FooterProps {
  brand?: string
}

export default function Footer({ brand = 'DHL Express' }: Partial<FooterProps>) {
  return (
    <footer className="bg-[#333333] py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <p className="font-[Inter] text-lg font-semibold text-[#FFCC00]">{brand}</p>
            <p className="mt-3 text-sm text-white/80">Reliable global shipping, customs expertise, and business logistics support.</p>
          </div>
          <div>
            <p className="font-semibold">Services</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>Express Worldwide</li>
              <li>Domestic Priority</li>
              <li>Freight Solutions</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Tools</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>Shipment Tracking</li>
              <li>Rate Calculator</li>
              <li>Pickup Scheduling</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li><Link href="#about">About</Link></li>
              <li><Link href="#contact">Contact</Link></li>
              <li><Link href="#case-studies">Case Studies</Link></li>
            </ul>
          </div>
        </div>
        <Separator className="my-6 bg-white/20" />
        <p className="text-xs text-white/70">© 2026 DHL Express Logistics Solutions. All rights reserved. Privacy · Terms · Compliance</p>
      </div>
    </footer>
  )
}
