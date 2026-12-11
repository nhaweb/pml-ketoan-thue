import type { Metadata } from 'next'
import { Footer, Header } from '@/components/sections/site-chrome'
import { privacyPolicy } from '@/content/legal/privacy'
import { site } from '@/content/site'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: `Điều khoản sử dụng | ${site.brand}`,
  description: `Điều khoản sử dụng website và các công cụ ước tính thuế tham khảo tại ${site.brand}.`,
  path: '/dieu-khoan-su-dung',
})

export default function TermsPage() {
  return (
    <>
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <div className="mx-auto max-w-[820px] rounded-3xl border border-slate-200 bg-white p-6 md:p-10">
          <span className="eyebrow">PHÁP LÝ</span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0B2545]">Điều khoản sử dụng</h1>
          <p className="mt-2 text-xs text-slate-500">
            Ngày hiệu lực: {privacyPolicy.effectiveDate} · Cập nhật lần cuối:{' '}
            {privacyPolicy.lastUpdated}
          </p>
          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-700">
            <h2 className="text-base font-extrabold text-[#0B2545]">1. Phạm vi sử dụng</h2>
            <p>
              Website {site.brand} do {site.legalName.value} vận hành nhằm cung cấp thông tin dịch vụ kế toán thuế và các công cụ ước tính tham khảo.
            </p>
            <h2 className="text-base font-extrabold text-[#0B2545]">2. Công cụ chỉ mang tính tham khảo</h2>
            <p>
              Kết quả từ các công cụ ước tính phí, thuế TNCN, TNDN, GTGT và lịch nộp tờ khai chỉ mang tính tham khảo, không thay thế tư vấn pháp lý hoặc tư vấn thuế chính thức cho từng bộ hồ sơ cụ thể.
            </p>
            <h2 className="text-base font-extrabold text-[#0B2545]">3. Giới hạn trách nhiệm &amp; Sở hữu trí tuệ</h2>
            <p>
              Chúng tôi không chịu trách nhiệm đối với các quyết định tự kê khai dựa trên số liệu ước tính khi chưa ký hợp đồng dịch vụ chính thức. Toàn bộ nội dung văn bản, giao diện thuộc quyền sở hữu của {site.legalName.value}.
            </p>
            <h2 className="text-base font-extrabold text-[#0B2545]">4. Cổng khách hàng (Demo) &amp; Luật áp dụng</h2>
            <p>
              Phiên bản cổng khách hàng hiện tại sử dụng dữ liệu mẫu minh họa, chưa kết nối dữ liệu cơ quan thuế. Các điều khoản này được điều chỉnh theo pháp luật nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
