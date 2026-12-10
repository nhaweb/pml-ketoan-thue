import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Noto_Sans } from 'next/font/google'
import { CookieNotice } from '@/components/cookie-notice'
import { FloatingCta } from '@/components/floating-cta'
import { site } from '@/content/site'
import { absoluteUrl, getBaseUrl } from '@/lib/seo'
import './globals.css'

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-be-vietnam-pro',
})

const notoSans = Noto_Sans({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-noto-sans',
})

const isPreviewOrDev =
  Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production'

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: `${site.brand} | ${site.tagline}`,
  description:
    'Giải pháp kế toán thuế minh bạch cho doanh nghiệp và hộ kinh doanh Việt Nam. Ước tính phí, lịch nộp tờ khai và yêu cầu tư vấn phù hợp.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: absoluteUrl('/'),
    title: `${site.brand} | ${site.tagline}`,
    description:
      'Giải pháp kế toán thuế minh bạch cho doanh nghiệp và hộ kinh doanh Việt Nam.',
    images: [
      {
        url: absoluteUrl('/opengraph-image'),
        width: 1200,
        height: 630,
        alt: `${site.brand} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.brand} | ${site.tagline}`,
    description:
      'Giải pháp kế toán thuế minh bạch cho doanh nghiệp và hộ kinh doanh Việt Nam.',
    images: [absoluteUrl('/opengraph-image')],
  },
  robots: isPreviewOrDev ? { index: false, follow: false } : { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body
        className={`${beVietnamPro.variable} ${notoSans.variable} pb-14 antialiased md:pb-0`}
      >
        {children}
        <FloatingCta />
        <CookieNotice gaId={process.env.NEXT_PUBLIC_GA_ID} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
