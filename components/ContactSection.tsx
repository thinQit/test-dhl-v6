'use client'

import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

interface ContactSectionProps {
  title?: string
  endpoint?: string
}

export default function ContactSection({
  title = 'Contact DHL Express Business Team',
  endpoint = '/api/contact',
}: Partial<ContactSectionProps>) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    company: '',
    message: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Validate
    if (!form.fullName || !form.email || !form.company || !form.message) {
      setError('Please complete all required fields.')
      return
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    if (res.ok) {
      setSuccess('Thanks. Your request has been submitted.')
      setForm({ fullName: '', email: '', company: '', message: '' })
    } else {
      const err = await res.json().catch(() => null)
      setError(err?.message ?? 'Submission failed. Please try again.')
    }
  }

  return (
    <section id="contact" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 text-center font-[Inter] text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <Card className="rounded-xl p-5">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#D40511]" />
                <p className="text-sm text-[#333333]">+49 228 182 0</p>
              </div>
            </Card>
            <Card className="rounded-xl p-5">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#D40511]" />
                <p className="text-sm text-[#333333]">business@dhl-express.example</p>
              </div>
            </Card>
            <Card className="rounded-xl p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-[#D40511]" />
                <p className="text-sm text-[#333333]">Fritz-Erler-Str. 5, 53113 Bonn, Germany</p>
              </div>
            </Card>
          </div>

          <Card className="rounded-xl p-6 lg:col-span-3">
            <form onSubmit={submit} className="space-y-4">
              <div>
                <Label htmlFor="fullName">Full Name*</Label>
                <Input
                  id="fullName"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="email">Business Email*</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="company">Company*</Label>
                <Input
                  id="company"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="message">How can we help?*</Label>
                <Textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              {error ? <p className="text-sm text-red-600">{error}</p> : null}
              {success ? <p className="text-sm text-green-600">{success}</p> : null}
              <Button className="w-full rounded-lg bg-[#D40511] text-white hover:bg-[#b1040e]">
                Submit Request
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  )
}
