'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

interface ContactInfo {
  icon: string;
  label: string;
  value: string;
}

interface ContactFormProps {
  headline: string;
  subheadline?: string;
  contactInfo?: ContactInfo[];
}

const iconMap: Record<string, React.ElementType> = {
  Mail,
  Phone,
  MapPin,
};

export default function ContactForm({
  headline = 'Let’s discuss your next business milestone',
  subheadline = 'Share your goals and challenges, and our team will get back to you within one business day.',
  contactInfo = [],
}: Partial<ContactFormProps>) {
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const defaultContactInfo: ContactInfo[] = [
    { icon: 'Mail', label: 'Email', value: 'hello@yourbusiness.com' },
    { icon: 'Phone', label: 'Phone', value: '+1 (555) 012-3456' },
    { icon: 'MapPin', label: 'Office', value: 'Downtown Business District' },
  ];

  const resolvedContactInfo = contactInfo.length > 0 ? contactInfo : defaultContactInfo;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!name) nextErrors.name = 'Name is required.';
    if (!email || !email.includes('@')) nextErrors.email = 'Valid email is required.';
    if (!message) nextErrors.message = 'Message is required.';
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      e.currentTarget.reset();
    }
  }

  return (
    <section className="py-20 md:py-24 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="animate-fade-in-up mt-12 grid gap-8 md:grid-cols-2">
          <Card className="card-hover rounded-xl border border-border bg-card shadow-sm transition-all duration-200">
            <CardContent className="p-6">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" placeholder="Your name" />
                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="your@email.com" />
                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" placeholder="How can we help?" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" placeholder="Tell us more..." rows={5} />
                  {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
                </div>
                <Button type="submit" className="w-full transition-all duration-200 hover:scale-105">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
          <div className="flex flex-col justify-center space-y-8">
            {resolvedContactInfo.map(function (info, i) {
              const Icon = iconMap[info.icon] || Star;
              return (
                <div key={i} className="flex items-start gap-4">
                  <span className="text-primary">{React.createElement(Icon, { className: 'h-6 w-6' })}</span>
                  <div>
                    <p className="font-semibold text-foreground">{info.label}</p>
                    <p className="text-muted-foreground">{info.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
