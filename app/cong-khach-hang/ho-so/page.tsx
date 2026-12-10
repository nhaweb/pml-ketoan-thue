import { ArrowRight, Check, Clock3, FolderOpen } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Footer, Header, MobileStickyCta } from '@/components/sections/site-chrome'
import { portalRepository } from '@/lib/portal/demo-repository'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: `Danh sách hồ sơ mẫu | ${siteConfig.brandName}`,
  description: 'Danh sách hồ sơ kê khai thuế theo kỳ trong chế độ xem trước Cổng khách hàng.',
  alternates: { canonical: '/cong-khach-hang/ho-so' },
}

export default async function HoSoListPage() {
  const cases = await portalRepository.lookupByTaxCode('0312345678')

  return (
    <>
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <div className="mx-auto max-w-[1000px] px-5 md:px-6">
          <span className="eyebrow">HỒ SƠ MẪU · MST 0312345678</span>
          <h1 className="section-title mt-2">Danh sách hồ sơ theo kỳ</h1>
          <p className="mt-2 text-xs text-slate-600">
            Dữ liệu minh họa từ DemoPortalRepository. Chọn một hồ sơ để xem chi tiết chứng từ và trao đổi.
          </p>

          <div className="mt-8 grid gap-4">
            {cases.map((item) => (
              <Link
                key={item.id}
                href={`/cong-khach-hang/ho-so/${item.id}`}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-teal-300 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <span className="icon-tile shrink-0">
                    <FolderOpen size={18} />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold text-[#0F766E]">{item.period}</span>
                    <h2 className="text-sm font-extrabold text-[#0B2545]">{item.title}</h2>
                    <p className="mt-1 text-xs text-slate-600">{item.companyName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#0F766E]">
                    {item.status === 'done' ? <Check size={13} /> : <Clock3 size={13} />}
                    {item.status === 'done' ? 'Hoàn tất' : 'Đang xử lý'}
                  </span>
                  <ArrowRight size={16} className="text-slate-400" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  )
}
