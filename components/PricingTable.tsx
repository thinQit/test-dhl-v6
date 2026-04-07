'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';

interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

interface PricingTableProps {
  headline: string;
  subheadline?: string;
  tiers: PricingTier[];
}

export default function PricingTable({
  headline = 'Flexible plans for every stage of growth',
  subheadline = 'Choose the level of support that fits your organization today, with room to scale tomorrow.',
  tiers = [],
}: Partial<PricingTableProps>) {
  const defaultTiers: PricingTier[] = [
    {
      name: 'Starter',
      price: '$1,500',
      period: 'month',
      description: 'For teams building a strong foundation.',
      features: ['Monthly strategy session', 'Operational health review', 'Email support'],
      ctaLabel: 'Get Started',
      ctaHref: '#contact',
      highlighted: false,
    },
    {
      name: 'Growth',
      price: '$3,500',
      period: 'month',
      description: 'For businesses ready to scale performance.',
      features: ['Bi-weekly advisory calls', 'KPI dashboard and reporting', 'Process optimization plan', 'Priority support'],
      ctaLabel: 'Choose Growth',
      ctaHref: '#contact',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For complex organizations with multi-team needs.',
      features: ['Dedicated consulting lead', 'Executive workshops', 'Cross-functional transformation support', 'Custom SLA'],
      ctaLabel: 'Talk to Sales',
      ctaHref: '#contact',
      highlighted: false,
    },
  ];

  const resolvedTiers = tiers.length > 0 ? tiers : defaultTiers;

  return (
    <section className="py-20 md:py-24 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="animate-fade-in-up mt-16 grid gap-8 md:grid-cols-3">
          {resolvedTiers.map(function (tier, i) {
            return (
              <Card
                key={i}
                className={`card-hover relative flex flex-col rounded-xl border border-border bg-card shadow-sm transition-all duration-200 ${
                  tier.highlighted ? 'ring-2 ring-ring md:scale-105' : ''
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                    {tier.period && <span className="text-muted-foreground">/{tier.period}</span>}
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {tier.features.map(function (feature, j) {
                      return (
                        <li key={j} className="flex items-start gap-2 text-sm">
                          <span className="mt-0.5 text-primary">&#10003;</span>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full transition-all duration-200 hover:scale-105" variant={tier.highlighted ? 'default' : 'outline'} asChild>
                    <a href={tier.ctaHref}>{tier.ctaLabel}</a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
