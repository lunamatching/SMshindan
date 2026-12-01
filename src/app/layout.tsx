import type { Metadata } from 'next'
import { Suspense } from 'react'
import { GoogleAnalytics } from '@next/third-parties/google'
import { Shippori_Mincho, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import HamburgerMenuWrapper from '@/components/HamburgerMenuWrapper'

const shippori = Shippori_Mincho({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-shippori',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

export const metadata: Metadata = {
  title: '深層欲求ディープタイプ診断',
  description: '4つの軸・12タイプで暴く、性愛欲求。あなたのディープタイプを診断します。',
  openGraph: {
    title: '深層欲求ディープタイプ診断',
    description: '4つの軸・12タイプで暴く、性愛欲求。',
    type: 'website',
    images: [{ url: 'https://lunadeeptype.vercel.app/og.png?v=3' }],
  },
  twitter: { card: 'summary_large_image', images: ['https://lunadeeptype.vercel.app/og.png?v=3'] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${shippori.variable} ${cormorant.variable}`}>
      <body className="min-h-screen" style={{ backgroundColor: '#f6f2f9' }}>
        <Suspense fallback={null}>
          <HamburgerMenuWrapper />
        </Suspense>
        <div className="max-w-lg mx-auto px-2 py-6">{children}</div>
        <GoogleAnalytics gaId="G-1WSCCRRH3M" />
      </body>
    </html>
  )
}
