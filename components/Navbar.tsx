'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, PackageCheck, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavbarProps {
  logo?: string
  navItems?: { label: string; href: string }[]
  ctaLabel?: string
  ctaHref?: string
}

export default function Navbar({
  logo = 'DHL Express',
  navItems = [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Team', href: '#team' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ],
  ctaLabel = 'Track a shipment',
  ctaHref = '/tracking',
}: Partial<NavbarProps>) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-primary">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
          <PackageCheck className="h-5 w-5 text-accent" />
          <span className="text-lg">{logo}</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-foreground transition hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="outline"
            className="rounded-lg border border-foreground bg-background text-foreground hover:bg-muted"
            asChild
          >
            <Link href="/tracking">{ctaLabel}</Link>
          </Button>
          <Button
            className="rounded-lg bg-accent text-accent-foreground hover:bg-accent/90"
            asChild
          >
            <Link href="/pricing">Get a quote</Link>
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-foreground md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div className={cn('border-t border-border bg-primary md:hidden', open ? 'block' : 'hidden')}>
        <div className="space-y-3 px-4 py-4">
          {navItems.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="block text-sm text-foreground"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              className="w-full rounded-lg border border-foreground bg-background text-foreground hover:bg-muted"
              asChild
            >
              <Link href="/tracking">{ctaLabel}</Link>
            </Button>
            <Button
              className="w-full rounded-lg bg-accent text-accent-foreground hover:bg-accent/90"
              asChild
            >
              <Link href="/pricing">Get a quote</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
