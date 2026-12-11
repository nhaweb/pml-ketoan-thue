import { format } from 'date-fns'
import { ArrowRight, CalendarClock, Check, Store } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { LeadForm } from '@/components/forms/lead-form'
import { Footer, Header } from '@/components/sections/site-chrome'
import { HkdCalculator } from '@/components/tools/calculators'
import { site } from '@/content/site'
import { formatMoney } from '@/lib/format'
import { createPageMetadata } from '@/lib/seo'
import { getUpcomingDeadlines } from '@/lib/tax/deadlines'
import { HKD_RULES_2026 } from '@/lib/tax/rules'

export const metadata: Metadata = createPageMetadata({
  title: `Giải pháp Hộ kinh doanh 2026 | ${site.brand}`,
  description:
    'Hướng dẫn hộ kinh doanh theo dõi doanh thu, ngưỡng miễn thuế 500 triệu/năm (từ 01/07/2026), mốc kê khai và lộ trình chuyển đổi lên doanh nghiệp.',
  path: '/ho-kinh-doanh',
})

export default function HoKinhDoanhPage() {
  const hkdDeadlines = getUpcomingDeadlines(2026, 'hkd')

  return (
    <>
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <div className="mx-auto max-w-[1240px] px-5 md:px-6">
          <div className="grid items-start gap-8 lg:grid-cols-[1.08fr_.92fr]">
            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-[13px] font-bold text-[#0F766E]">
                  <Store size={14} /> HỘ KINH DOANH · LỘ TRÌNH 2026
                </div>
                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B2545] md:text-4xl">
                  Đồng hành Hộ kinh doanh chuyển đổi minh bạch sau khi bỏ thuế khoán
                </h1>
                <p className="mt-3 text-[15px] leading-7 text-slate-700">
                  Theo Luật Thuế TNCN 109/2025/QH15 (Điều 29 khoản 2) và Nghị định 68/2026/NĐ-CP, hộ kinh doanh có doanh thu từ{' '}
                  <strong>{formatMoney(HKD_RULES_2026.annualExemptThreshold.amount)}/năm</strong> trở xuống được miễn thuế GTGT và TNCN áp dụng từ kỳ tính thuế 2026 (<strong>{HKD_RULES_2026.annualExemptThreshold.effectiveDate}</strong>; lưu ý hộ ≤ 500 triệu vẫn cần thông báo doanh thu năm chậm nhất 31/01 năm sau). Hộ có doanh thu từ 1 tỷ đồng/năm trở lên bắt buộc sử dụng hóa đơn điện tử có mã hoặc khởi tạo từ máy tính tiền.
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
                    'Rà soát doanh thu thực tế theo ngưỡng 500 triệu/năm từ 01/01/2026',
                    'Thiết lập hóa đơn điện tử từ máy tính tiền (bắt buộc khi ≥ 1 tỷ/năm)',
                    'Thông báo doanh thu năm trước 31/01 (với HKD ≤ 500tr) & sổ sách chứng từ',
                    'Tư vấn thời điểm chuyển đổi lên Công ty TNHH để khấu trừ chi phí',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex gap-2 rounded-xl bg-slate-50 p-3.5 text-[13px] font-medium text-slate-700"
                    >
                      <Check size={15} className="mt-0.5 shrink-0 text-[#0F766E]" />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/dich-vu/thanh-lap-chuyen-doi"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0B2545] px-4 text-sm font-bold text-white hover:bg-slate-800"
                  >
                    Xem gói chuyển đổi lên DN <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/lich-thue"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-bold text-[#0B2545] hover:bg-slate-50"
                  >
                    Xem toàn bộ lịch thuế (.ics)
                  </Link>
                </div>
              </div>

              <HkdCalculator enabled />

              <section className="rounded-3xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2.5">
                  <CalendarClock size={18} className="text-[#0F766E]" />
                  <h2 className="text-lg font-extrabold text-[#0B2545]">
                    Mốc kê khai tham khảo dành cho Hộ kinh doanh (2026)
                  </h2>
                </div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-[13px]">
                    <caption className="sr-only">Các mốc kê khai hộ kinh doanh</caption>
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-600">
                        <th className="py-2 pr-4 font-bold">Kỳ</th>
                        <th className="py-2 pr-4 font-bold">Nghĩa vụ</th>
                        <th className="py-2 font-bold">Hạn dự kiến</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {hkdDeadlines.map((dl) => (
                        <tr key={dl.key}>
                          <td className="py-2.5 pr-4 font-semibold text-slate-700">{dl.periodLabel}</td>
                          <td className="py-2.5 pr-4 text-[#0B2545]">{dl.label}</td>
                          <td className="py-2.5 font-bold tabular-nums text-[#0F766E]">
                            {format(dl.adjustedDueDate, 'dd/MM/yyyy')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            <LeadForm sourcePage="/ho-kinh-doanh" defaultService="thanh-lap-chuyen-doi" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
