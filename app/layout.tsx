import './globals.css'
import { Inter, IBM_Plex_Sans } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-ibm-plex-sans',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${ibmPlexSans.variable} font-sans bg-background text-foreground`}>
        <Navbar
          logo="DHL Express Business"
          navItems={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Tracking', href: '/tracking' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'Case Studies', href: '/case-studies' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ]}
          ctaLabel="Track a shipment"
          ctaHref="/tracking"
        />
        {children}
        <Footer
          brand="DHL Express Business"
          description="International express shipping with tracking, customs guidance, and business support."
          columns={[
            {
              title: 'Services',
              links: [
                { label: 'Express Worldwide', href: '/services#express-worldwide' },
                { label: 'Customs guidance', href: '/services#customs' },
                { label: 'Pickup scheduling', href: '/services#pickup' },
              ],
            },
            {
              title: 'Tools',
              links: [
                { label: 'Tracking', href: '/tracking' },
                { label: 'Pricing & quotes', href: '/pricing' },
              ],
            },
            {
              title: 'Company',
              links: [
                { label: 'About', href: '/about' },
                { label: 'Case studies', href: '/case-studies' },
                { label: 'Contact', href: '/contact' },
              ],
            },
          ]}
          copyright="© 2026 DHL Express Business. This is a demo website blueprint."
        />
      </body>
    </html>
  )
}
