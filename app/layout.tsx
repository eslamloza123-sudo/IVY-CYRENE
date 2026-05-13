import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Ivy Cyrene Hotel - Restaurant Booking',
  description: 'Experience world-class dining at Ivy Cyrene Hotels. Book your table at our exclusive Italian, Mexican, Seafood, and Oriental restaurants.',
  keywords: ['hotel', 'restaurant', 'booking', 'Cyrene', 'luxury dining', 'Sharm El Sheikh'],
  authors: [{ name: 'Ivy Cyrene Hotels' }],
  openGraph: {
    title: 'Ivy Cyrene Hotel - Restaurant Booking',
    description: 'Experience world-class dining at Ivy Cyrene Hotels',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0A1626',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${geist.variable} ${geistMono.variable} ${playfair.variable} font-sans antialiased min-h-screen`}
      >
        {children}
        <Toaster position="top-center" richColors />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
