'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface FAQItem {
  question: string
  answer: string
}

interface FAQAccordionProps {
  title?: string
  faqs?: FAQItem[]
}

export default function FAQAccordion({
  title = 'Frequently Asked Questions',
  faqs = [
    { question: 'How fast is DHL Express international shipping?', answer: 'Typical transit is 1-3 business days depending on route, customs, and pickup cut-off.' },
    { question: 'Can I get business pricing for recurring shipments?', answer: 'Yes. We offer tiered plans and negotiated enterprise rates based on volume and destination mix.' },
    { question: 'Do you provide customs documentation support?', answer: 'Absolutely. Our team provides guidance on required paperwork and clearance-ready shipment setup.' },
    { question: 'Can I integrate tracking with my store or ERP?', answer: 'Yes, DHL supports integration workflows and API-based tracking visibility for operational teams.' },
  ],
}: Partial<FAQAccordionProps>) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="bg-[#F5F5F5] py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <h2 className="mb-8 text-center font-[Inter] text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = open === idx
            return (
              <Card key={faq.question} className="rounded-xl p-0">
                <button
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                  onClick={() => setOpen(isOpen ? null : idx)}
                >
                  <span className="font-medium text-[#333333]">{faq.question}</span>
                  <ChevronDown className={cn('h-5 w-5 text-[#D40511] transition', isOpen ? 'rotate-180' : 'rotate-0')} />
                </button>
                {isOpen ? <div className="px-5 pb-5 text-sm text-[#333333]/80">{faq.answer}</div> : null}
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
