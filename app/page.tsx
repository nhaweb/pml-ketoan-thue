import TaxSite from '@/components/tax-site'
import { siteConfig } from '@/lib/site-config'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'AccountingService',
  name: siteConfig.brandName,
  legalName: siteConfig.legalName,
  taxID: siteConfig.taxId,
  url: siteConfig.siteUrl,
  telephone: siteConfig.phoneDisplay,
  email: siteConfig.email,
  openingHours: siteConfig.openingHours,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Tầng 5, 128 Nguyễn Thị Minh Khai, Quận 3',
    addressLocality: 'TP. Hồ Chí Minh',
    addressCountry: 'VN',
  },
  description: 'Dịch vụ kế toán thuế cho doanh nghiệp và hộ kinh doanh tại Việt Nam.',
  areaServed: { '@type': 'Country', name: 'Vietnam' },
  serviceType: ['Kế toán thuế', 'Tư vấn thuế', 'Thành lập doanh nghiệp'],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <TaxSite />
    </>
  )
}
