import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Lienmark — Asset lien registry',
  description: 'A shared asset registry for lenders. Check claims, coordinate signatures, and track disbursement holds on Stellar testnet.',
  generator: 'Lienmark',
  applicationName: 'Lienmark',
  keywords: ['asset lien registry', 'Stellar', 'lending', 'collateral', 'disbursement hold'],
  openGraph: {
    type: 'website',
    siteName: 'Lienmark',
    title: 'Lienmark — Asset lien registry',
    description: 'A shared asset registry for lenders on Stellar testnet.',
  },
  twitter: {
    card: 'summary',
    title: 'Lienmark — Asset lien registry',
    description: 'A shared asset registry for lenders on Stellar testnet.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f7f6',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geist.variable} ${geistMono.variable} antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
