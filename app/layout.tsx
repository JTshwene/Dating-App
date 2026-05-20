import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sparq — Find Your Match',
  description: 'Modern dating app to find meaningful connections',
  manifest: '/manifest.json',
  themeColor: '#0a0a0a',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0a0a0a] text-white antialiased">
        {children}
      </body>
    </html>
  )
}
