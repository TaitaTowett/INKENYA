import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { assetPath } from '@/lib/utils'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'INKENYA.COM — Plan your Kenyan visit',
  description:
    'Plan a personalized Kenya trip with budget-aware itineraries, destination discovery, accommodation ideas, local experiences and downloadable brochures.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: assetPath('/icon-light-32x32.png'), media: '(prefers-color-scheme: light)' },
      { url: assetPath('/icon-dark-32x32.png'), media: '(prefers-color-scheme: dark)' },
      { url: assetPath('/icon.svg'), type: 'image/svg+xml' },
    ],
    apple: assetPath('/apple-icon.png'),
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#5b21b6',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light ${geist.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
