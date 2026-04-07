"use client";

import Image from 'next/image'
import { Card } from '@/components/ui/card'

interface TeamMember {
  name: string
  role: string
  bio: string
  expertise: string[]
  photo: string
}

interface TeamGridProps {
  title?: string
  members?: TeamMember[]
}

export default function TeamGrid({
  title = 'Leadership Team',
  members = [
    {
      name: 'Elena Bauer',
      role: 'Regional Operations Director',
      bio: 'Leads multimarket operations with a focus on route optimization and service quality.',
      expertise: ['Network Planning', 'SLA Delivery', 'Cross-Border'],
      photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577351/site-images/team-people/12903244.jpg',
    },
    {
      name: 'Marcus Stein',
      role: 'Head of Customs Strategy',
      bio: 'Supports enterprise clients with customs frameworks and trade compliance workflows.',
      expertise: ['Customs', 'Trade Docs', 'Regulatory'],
      photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577363/site-images/team-people/12903169.jpg',
    },
    {
      name: 'Priya Menon',
      role: 'Customer Experience Manager',
      bio: 'Owns support programs, proactive communication, and post-shipment service excellence.',
      expertise: ['Client Success', 'Escalation', 'Account Health'],
      photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577327/site-images/team-people/12899112.jpg',
    },
  ],
}: Partial<TeamGridProps>) {
  return (
    <section id="team" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 text-center font-[Inter] text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <Card key={member.name} className="overflow-hidden rounded-xl">
              <Image src={member.photo} alt={member.name} width={1200} height={800} unoptimized className="h-56 w-full object-cover" />
              <div className="p-6">
                <h3 className="font-[Inter] text-xl font-semibold text-[#333333]">{member.name}</h3>
                <p className="text-sm font-medium text-[#D40511]">{member.role}</p>
                <p className="mt-3 text-sm text-[#333333]/80">{member.bio}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {member.expertise.map((tag) => (
                    <span key={tag} className="rounded-full bg-[#FFCC00]/30 px-3 py-1 text-xs text-[#333333]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
