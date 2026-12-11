import TaxSite from '@/components/tax-site'
import { FAQS } from '@/content/faq'
import { site } from '@/content/site'
import { absoluteUrl } from '@/lib/seo'

const sameAs = Object.values(site.social).filter((url) => url.length > 0)

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    name: site.brand,
    legalName: site.legalName.value,
    ...(site.taxCode.show ? { taxID: site.taxCode.value } : {}),
    url: absoluteUrl('/'),
    logo: absoluteUrl('/icon.svg'),
    image: absoluteUrl('/opengraph-image'),
    priceRange: '500.000đ - 3.500.000đ+',
    telephone: site.hotline.display,
    email: site.email.value,
    openingHours: site.workingHours.schema,
    ...(sameAs.length > 0 ? { sameAs } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.value,
      addressLocality: 'TP. Hồ Chí Minh',
      addressCountry: 'VN',
    },
    description: 'Dịch vụ kế toán thuế cho doanh nghiệp và hộ kinh doanh tại Việt Nam.',
    areaServed: { '@type': 'Country', name: 'Vietnam' },
    serviceType: ['Kế toán thuế', 'Tư vấn thuế', 'Thành lập doanh nghiệp'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  },
]

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <TaxSite />
    </>
  )
}
