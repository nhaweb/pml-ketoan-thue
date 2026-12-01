import TaxSite from '@/components/tax-site'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'AccountingService',
  name: 'An Tín Tax',
  url: 'https://thue-hub.vercel.app/',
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
