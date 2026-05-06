import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import { MainLayout } from '@/components/main-layout'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const customFont = localFont({
  src: './fonts/SaenggeoJincheon.ttf',
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Yoon Mango Portfolio',
  description: 'Welcome to Yoon Mango portfolio showcasing webtoons, illustrations, and commission work.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.webp',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.webp',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    apple: '/apple-icon.webp',
  },
}

export const viewport: Viewport = {
  themeColor: '#f5e642',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <body className={`${customFont.variable} ${customFont.className} antialiased`}>
        <MainLayout>{children}</MainLayout>
        <Toaster position="bottom-right" />
        <Analytics />
      </body>
    </html>
  )
}
