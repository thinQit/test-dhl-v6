"use client";

import { Card } from '@/components/ui/card'

interface CaseStudy {
  title: string
  challenge: string
  solution: string
  results: string
  industry: string[]
}

interface CaseStudiesGridProps {
  title?: string
  studies?: CaseStudy[]
}

export default function CaseStudiesGrid({
  title = 'Case Studies',
  studies = [
    {
      title: 'Medical Device Export Program',
      challenge: 'Frequent border delays affecting hospital replenishment schedules.',
      solution: 'Implemented customs-preclearance workflow and milestone alerts.',
      results: 'Reduced clearance delays by 41% and improved on-time delivery to 99.1%.',
      industry: ['Healthcare', 'International'],
    },
    {
      title: 'Retail Peak Season Scale-Up',
      challenge: 'Holiday volume spikes caused handoff bottlenecks and increased claims.',
      solution: 'Added regional sort routing and surge-capacity lane allocation.',
      results: 'Processed 2.3x seasonal volume with 32% fewer support tickets.',
      industry: ['E-commerce', 'Retail'],
    },
    {
      title: 'Automotive Parts Continuity',
      challenge: 'Line-stop risk due to late inbound components.',
      solution: 'Deployed priority lane + same-day critical backup dispatch.',
      results: 'Avoided downtime incidents for 6 months and stabilized production flow.',
      industry: ['Automotive', 'Manufacturing'],
    },
  ],
}: Partial<CaseStudiesGridProps>) {
  return (
    <section id="case-studies" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 text-center font-[Inter] text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {studies.map((study) => (
            <Card key={study.title} className="rounded-xl p-6">
              <h3 className="font-[Inter] text-xl font-semibold text-[#333333]">{study.title}</h3>
              <p className="mt-3 text-sm text-[#333333]/80">
                <span className="font-semibold text-[#333333]">Challenge:</span> {study.challenge}
              </p>
              <p className="mt-2 text-sm text-[#333333]/80">
                <span className="font-semibold text-[#333333]">Solution:</span> {study.solution}
              </p>
              <p className="mt-2 text-sm text-[#333333]/80">
                <span className="font-semibold text-[#333333]">Results:</span> {study.results}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {study.industry.map((tag) => (
                  <span key={tag} className="rounded-full bg-[#F5F5F5] px-3 py-1 text-xs text-[#333333]">
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
