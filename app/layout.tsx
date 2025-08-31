import './globals.css'
import '@coinbase/onchainkit/styles.css'
import type { Metadata, Viewport } from 'next'
import { Providers } from './providers'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'Influent AI',
  description: 'AI-powered micro-influencer matching and campaign management',
  other: {
    'fc:frame': JSON.stringify({
      version: 'next',
      imageUrl: `${process.env.NEXT_PUBLIC_URL}/hero.png`,
      button: {
        title: 'Launch Influent AI',
        action: {
          type: 'launch_frame',
          name: 'Influent AI',
          url: process.env.NEXT_PUBLIC_URL,
          splashImageUrl: `${process.env.NEXT_PUBLIC_URL}/splash.png`,
          splashBackgroundColor: '#f1f5f9',
        },
      },
    }),
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
