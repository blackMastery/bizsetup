import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-playfair',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Business Essentials Setup - Professional Email, Security & Online Presence in One Week',
  description: 'Get your business online professionally. Custom email, secure passwords, and social profiles set up in one week. $597 flat rate.',
  keywords: ['business email setup', 'professional email', 'business setup', 'online presence', 'password manager', 'google business profile'],
  authors: [{ name: 'BizSetup' }],
  openGraph: {
    title: 'Business Essentials Setup - Professional Email & Online Presence',
    description: 'Get your business online professionally in one week. $597 flat rate.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className={`${dmSans.className} text-gray-800 antialiased`}>
        {children}
      </body>
    </html>
  )
}
