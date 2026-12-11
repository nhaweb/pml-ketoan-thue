import type { Metadata } from 'next'
import { Footer, Header } from '@/components/sections/site-chrome'
import { PricingPageClient } from '@/components/tools/pricing-matrix'
import { PLANS } from '@/content/plans'
import { site } from '@/content/site'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: `Bảng giá dịch vụ kế toán thuế | ${site.brand}`,
  description:
    'Bảng giá kế toán thuế trọn gói theo số chứng từ, ngành nghề, quy mô nhân sự và các dịch vụ lẻ.',
  path: '/bang-gia',
})

export default function BangGiaPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `Bảng giá ${site.brand}`,
    itemListElement: PLANS.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: p.pricePerMonth ?? undefined,
      priceCurrency: 'VND',
      description: p.audience,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <div className="mx-auto max-w-[1240px] px-5 md:px-6">
          <PricingPageClient />
        </div>
      </main>
      <Footer />
    </>
  )
}
