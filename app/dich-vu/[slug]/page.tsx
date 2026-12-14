import { ArrowLeft, Check, ClipboardList, FileCheck2 } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LeadForm } from '@/components/forms/lead-form'
import { Footer, Header } from '@/components/sections/site-chrome'
import { FAQS } from '@/content/faq'
import { getServiceBySlug, SERVICES } from '@/content/services'
import { site } from '@/content/site'
import { formatMoney } from '@/lib/format'
import { absoluteUrl, createPageMetadata } from '@/lib/seo'
import type { ServiceKey } from '@/lib/types'

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}
  return createPageMetadata({
    title: `${service.title} | ${site.brand}`,
    description: service.summary,
    path: `/dich-vu/${service.slug}`,
  })
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const relatedFaqs = FAQS.filter((f) => service.relatedFaq.includes(f.id))
  const defaultServiceKey: ServiceKey =
    service.slug === 'bhxh-bang-luong' ? 'ke-toan-tron-goi' : (service.slug as ServiceKey)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.summary,
      provider: {
        '@type': 'AccountingService',
        name: site.legalName.value,
        url: absoluteUrl('/'),
      },
      areaServed: 'VN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: absoluteUrl('/') },
        {
          '@type': 'ListItem',
          position: 2,
          name: service.title,
          item: absoluteUrl(`/dich-vu/${service.slug}`),
        },
      ],
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <div className="mx-auto max-w-[1240px] px-5 md:px-6">
          <Link
            href="/#services"
            className="inline-flex min-h-11 items-center gap-2 text-xs font-bold text-[#0F766E] hover:underline"
          >
            <ArrowLeft size={14} /> Quay lại danh sách dịch vụ
          </Link>

          <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.1fr_.9fr]">
            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
                <span className="eyebrow">CHI TIẾT DỊCH VỤ</span>
                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B2545] md:text-4xl">
                  {service.title}
                </h1>
                <p className="mt-3 text-sm leading-7 text-slate-700">{service.summary}</p>
                <p className="mt-4 inline-flex rounded-xl bg-teal-50 px-3 py-1.5 text-xs font-bold text-[#0F766E]">
                  {service.priceLabel ??
                    (service.fromPrice ? `Từ ${formatMoney(service.fromPrice)}` : 'Báo giá theo hồ sơ')}
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#0B2545]">
                      <FileCheck2 size={16} className="text-[#0F766E]" /> Phạm vi bàn giao
                    </h2>
                    <ul className="mt-3 grid gap-2 text-xs leading-5 text-slate-700">
                      {service.deliverables.map((d) => (
                        <li key={d} className="flex gap-2">
                          <Check size={14} className="mt-0.5 shrink-0 text-[#0F766E]" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#0B2545]">
                      <ClipboardList size={16} className="text-[#0F766E]" /> Hồ sơ cần chuẩn bị
                    </h2>
                    <ul className="mt-3 grid gap-2 text-xs leading-5 text-slate-700">
                      {service.requiredDocs.map((doc) => (
                        <li key={doc} className="flex gap-2">
                          <Check size={14} className="mt-0.5 shrink-0 text-[#0F766E]" />
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <h2 className="text-sm font-extrabold text-[#0B2545]">Quy trình thực hiện</h2>
                  <ol className="mt-3 grid gap-2 text-xs text-slate-700 sm:grid-cols-2">
                    {service.steps.map((step, i) => (
                      <li key={step} className="rounded-xl bg-slate-50 p-3">
                        <span className="font-mono text-[13px] font-bold text-[#0F766E]">
                          BƯỚC {i + 1}
                        </span>
                        <p className="mt-1 font-semibold text-[#0B2545]">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {relatedFaqs.length > 0 && (
                <div className="rounded-3xl border border-slate-200 bg-white p-6">
                  <h2 className="text-base font-extrabold text-[#0B2545]">Câu hỏi liên quan</h2>
                  <div className="mt-4 grid gap-3">
                    {relatedFaqs.map((faq) => (
                      <div key={faq.id} className="rounded-xl bg-slate-50 p-4">
                        <h3 className="text-xs font-bold text-[#0B2545]">{faq.question}</h3>
                        <p className="mt-1.5 text-xs leading-5 text-slate-700">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <LeadForm sourcePage={`/dich-vu/${service.slug}`} defaultService={defaultServiceKey} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
