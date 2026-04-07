"use client";

import { Card } from '@/components/ui/card'
import { Star } from 'lucide-react'

interface Testimonial {
  quote: string
  name: string
  title: string
  company: string
}

interface TestimonialsGridProps {
  title?: string
  testimonials?: Testimonial[]
}

export default function TestimonialsGrid({
  title = 'Trusted by Global Teams',
  testimonials = [
    {
      quote: 'DHL gave us predictable delivery windows across Europe and Asia, which improved our customer retention.',
      name: 'Sophia Reed',
      title: 'Supply Chain Lead',
      company: 'Northline Retail',
    },
    {
      quote: 'The tracking visibility and customs support cut our exceptions by nearly half in one quarter.',
      name: 'Arjun Patel',
      title: 'Operations Manager',
      company: 'MediCore Labs',
    },
    {
      quote: 'From onboarding to scaling, their account team has been structured, responsive, and practical.',
      name: 'Daniel Cho',
      title: 'Logistics Director',
      company: 'VoltEdge Electronics',
    },
  ],
}: Partial<TestimonialsGridProps>) {
  return (
    <section className="bg-[#F5F5F5] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 text-center font-[Inter] text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="rounded-xl p-6 lg:col-span-1">
            <p className="font-[Inter] text-3xl font-bold text-[#D40511]">4.9/5</p>
            <p className="mt-2 text-sm text-[#333333]/80">Average customer rating across enterprise accounts.</p>
            <div className="mt-3 flex gap-1 text-[#FFCC00]">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-4 w-4 fill-current" />
              ))}
            </div>
          </Card>
          {testimonials.map((item) => (
            <Card key={item.name} className="rounded-xl p-6 lg:col-span-1">
              <p className="text-sm text-[#333333]/90">“{item.quote}”</p>
              <div className="mt-5">
                <p className="font-semibold text-[#333333]">{item.name}</p>
                <p className="text-xs text-[#333333]/70">
                  {item.title}, {item.company}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
