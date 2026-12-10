import { ArrowRight, Check, Store } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { LeadForm } from '@/components/forms/lead-form'
import { Footer, Header, MobileStickyCta } from '@/components/sections/site-chrome'
import { HkdCalculator } from '@/components/tools/calculators'
import { formatMoney } from '@/lib/format'
import { siteConfig } from '@/lib/site-config'
import { HKD_RULES_2026 } from '@/lib/tax/rules'

export const metadata: Metadata = {
  title: `Giải pháp Hộ kinh doanh sau bỏ thuế khoán 2026 | ${siteConfig.brandName}`,
  description:
    'Hướng dẫn hộ kinh doanh theo dõi doanh thu, ngưỡng miễn thuế 500 triệu/năm từ 2026 và lộ trình chuyển đổi lên doanh nghiệp.',
  alternates: { canonical: '/ho-kinh-doanh' },
}

export default function HoKinhDoanhPage() {
  const hkdEstimateEnabled = process.env.FEATURE_HKD_ESTIMATE === 'true'

  return (
    <>
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <div className="mx-auto max-w-[1240px] px-5 md:px-6">
          <div className="grid items-start gap-8 lg:grid-cols-[1.08fr_.92fr]">
            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-[11px] font-bold text-[#0F766E]">
                  <Store size={14} /> HỘ KINH DOANH · CHÍNH SÁCH 2026
                </div>
                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B2545] md:text-4xl">
                  Đồng hành Hộ kinh doanh chuyển đổi minh bạch sau khi bỏ thuế khoán
                </h1>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  Từ năm 2026, ngưỡng doanh thu miễn thuế của hộ kinh doanh là{' '}
                  <strong>{formatMoney(HKD_RULES_2026.annualExemptThreshold.amount)}/năm</strong>. PML Tax hỗ trợ hộ kinh doanh thiết lập sổ sách doanh thu, hóa đơn điện tử và lộ trình lên doanh nghiệp khi cần thiết.
                </p>

                <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
                  <Image
                    src="/images/hkd-retail.jpg"
                    alt="Chủ hộ kinh doanh theo dõi doanh thu và hóa đơn điện tử trên máy tính bảng"
                    width={640}
                    height={400}
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="h-52 w-full object-cover sm:h-60"
                  />
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    'Rà soát doanh thu thực tế so với ngưỡng miễn thuế 500 triệu/năm',
                    'Thiết lập hóa đơn điện tử khởi tạo từ máy tính tiền đúng quy định',
                    'Sổ sách theo dõi chứng từ đầu vào, tránh rủi ro truy thu',
                    'Tư vấn thời điểm chuyển đổi lên Công ty TNHH để khấu trừ chi phí',
                  ].map((item) => (
                    <div key={item} className="flex gap-2 rounded-xl bg-slate-50 p-3.5 text-xs font-medium text-slate-700">
                      <Check size={15} className="mt-0.5 shrink-0 text-[#0F766E]" />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/dich-vu/thanh-lap-chuyen-doi"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0B2545] px-4 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    Xem gói chuyển đổi lên DN <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/lich-thue"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 text-xs font-bold text-[#0B2545] hover:bg-slate-50"
                  >
                    Xem lịch nộp tờ khai HKD
                  </Link>
                </div>
              </div>

              <HkdCalculator enabled={hkdEstimateEnabled} />
            </div>

            <LeadForm sourcePage="/ho-kinh-doanh" defaultService="thanh-lap-chuyen-doi" />
          </div>
        </div>
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  )
}
