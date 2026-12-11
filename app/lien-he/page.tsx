import { Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { LeadForm } from '@/components/forms/lead-form'
import { Footer, Header } from '@/components/sections/site-chrome'
import { site } from '@/content/site'
import { absoluteUrl, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: `Liên hệ ${site.brand}`,
  description: `Liên hệ tư vấn kế toán thuế ${site.brand} qua hotline ${site.hotline.display}, Zalo hoặc đặt lịch tại văn phòng.`,
  path: '/lien-he',
})

export default function LienHePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: absoluteUrl('/lien-he'),
    mainEntity: {
      '@type': 'AccountingService',
      name: site.legalName.value,
      telephone: site.hotline.display,
      email: site.email.value,
      openingHours: site.workingHours.schema,
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.value,
        addressCountry: 'VN',
      },
    },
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
          <div className="max-w-2xl">
            <span className="eyebrow">KẾT NỐI TRỰC TIẾP</span>
            <h1 className="section-title mt-2">Liên hệ {site.brand}</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Chọn kênh thuận tiện nhất để trao đổi về hồ sơ kế toán thuế, thủ tục thành lập hoặc chuyển đổi hộ kinh doanh.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <a
              href={`tel:${site.hotline.tel}`}
              className="service-card flex items-start gap-4"
            >
              <span className="icon-tile shrink-0">
                <Phone size={20} />
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-[#0B2545]">Hotline tư vấn</h2>
                <p className="mt-1 text-base font-extrabold text-[#0F766E]">{site.hotline.display}</p>
                <p className="mt-1 text-xs text-slate-600">{site.workingHours.label}</p>
              </div>
            </a>

            <a
              href={site.zalo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="service-card flex items-start gap-4"
            >
              <span className="icon-tile shrink-0">
                <MessageCircle size={20} />
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-[#0B2545]">Zalo tư vấn</h2>
                <p className="mt-1 text-sm font-bold text-[#0F766E]">Nhắn tin qua Zalo</p>
                <p className="mt-1 text-xs text-slate-600">Phản hồi trong giờ làm việc</p>
              </div>
            </a>

            <a href={`mailto:${site.email.value}`} className="service-card flex items-start gap-4">
              <span className="icon-tile shrink-0">
                <Mail size={20} />
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-[#0B2545]">Email tiếp nhận</h2>
                <p className="mt-1 text-sm font-bold text-[#0F766E]">{site.email.value}</p>
                <p className="mt-1 text-xs text-slate-600">Gửi hồ sơ hoặc yêu cầu báo giá</p>
              </div>
            </a>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_1.05fr]">
            <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
              <h2 className="text-lg font-extrabold text-[#0B2545]">Văn phòng &amp; giờ làm việc</h2>
              <div className="space-y-3 text-xs leading-6 text-slate-700">
                <p className="flex items-start gap-2.5">
                  <MapPin size={16} className="mt-1 shrink-0 text-[#0F766E]" />
                  <span>
                    <strong className="block text-[#0B2545]">{site.legalName.value}</strong>
                    {site.address.value}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock3 size={16} className="shrink-0 text-[#0F766E]" />
                  <span>{site.workingHours.label}</span>
                </p>
              </div>

              <a
                href={site.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 text-xs font-bold text-[#0B2545] hover:bg-slate-50"
              >
                <MapPin size={14} className="text-[#0F766E]" /> Chỉ đường trên Google Maps
              </a>

              {site.address.mapEmbedUrl && (
                <div className="overflow-hidden rounded-2xl border border-slate-200">
                  <iframe
                    src={site.address.mapEmbedUrl}
                    title="Bản đồ văn phòng"
                    loading="lazy"
                    className="h-64 w-full border-0"
                  />
                </div>
              )}
            </div>

            <LeadForm sourcePage="/lien-he" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
