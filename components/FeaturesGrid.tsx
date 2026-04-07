"use client";

import React from 'react';
import { Sparkles, Globe, Shield, Briefcase, BarChart3, Users, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesGridProps {
  badge?: string;
  headline: string;
  subheadline?: string;
  features: Feature[];
}

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  Globe,
  Shield,
  Briefcase,
  BarChart3,
  Users,
  Star,
};

export default function FeaturesGrid({
  badge = 'Our Services',
  headline = 'Business solutions built for measurable growth',
  subheadline = 'From strategy to execution, we help organizations modernize operations, strengthen performance, and scale with confidence.',
  features = [],
}: Partial<FeaturesGridProps>) {
  const defaultFeatures: Feature[] = [
    { icon: 'Briefcase', title: 'Strategic Advisory', description: 'Actionable roadmaps aligned to your business goals and market realities.' },
    { icon: 'BarChart3', title: 'Performance Optimization', description: 'Data-led improvements that reduce inefficiencies and increase profitability.' },
    { icon: 'Shield', title: 'Risk & Compliance', description: 'Frameworks that protect operations while keeping you audit-ready.' },
    { icon: 'Globe', title: 'Market Expansion', description: 'Go-to-market support for entering new regions and customer segments.' },
    { icon: 'Users', title: 'Team Enablement', description: 'Leadership coaching and capability programs that elevate execution.' },
    { icon: 'Sparkles', title: 'Digital Transformation', description: 'Technology integration that simplifies workflows and improves outcomes.' },
  ];

  const resolvedFeatures = features.length > 0 ? features : defaultFeatures;

  return (
    <section className="py-20 md:py-24 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          {badge && <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">{badge}</span>}
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="animate-fade-in-up mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {resolvedFeatures.map(function (feature, index) {
            const Icon = iconMap[feature.icon] || Star;
            return (
              <Card key={index} className="card-hover rounded-xl border border-border bg-card shadow-sm transition-all duration-200">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {React.createElement(Icon, { className: 'h-6 w-6' })}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
