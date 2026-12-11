import type { Metadata } from 'next'
import { Footer, Header, MobileStickyCta } from '@/components/sections/site-chrome'
import { TaxCalendarClient } from '@/components/tools/tax-calendar-client'
import { site } from '@/content/site'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: `Lịch nộp tờ khai thuế cá nhân hóa (.ics) | ${site.brand}`,
  description:
    'Tra cứu hạn nộp tờ khai thuế GTGT, TNCN, TNDN theo tháng/quý/năm, tự động dời ngày làm việc kế tiếp và tải file .ics.',
  path: '/lich-thue',
})

export default function LichThuePage() {
  return (
    <>
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <div className="mx-auto max-w-[1240px] px-5 md:px-6">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">CÔNG CỤ TUÂN THỦ</span>
            <h1 className="section-title mt-2">Lịch nộp tờ khai thuế cá nhân hóa</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Chọn loại hình kê khai của bạn để xem toàn bộ mốc thời gian trong năm (tự động chuyển sang ngày làm việc kế tiếp nếu trùng cuối tuần/lễ cố định) và xuất file <code>.ics</code> nhập vào Google Calendar / Outlook.
            </p>
          </div>
          <TaxCalendarClient />
        </div>
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  )
}
