import type { Metadata } from 'next'
import { ClientPortalLookup } from '@/components/portal/portal-preview'
import { Footer, Header, MobileStickyCta } from '@/components/sections/site-chrome'
import { site } from '@/content/site'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: `Cổng khách hàng (Bản xem trước) | ${site.brand}`,
  description:
    'Xem trước cổng khách hàng PML Tax: tra cứu tiến độ hồ sơ thuế, chứng từ và trao đổi với chuyên viên.',
  path: '/cong-khach-hang',
  noIndex: true,
})

export default function CongKhachHangPage() {
  return (
    <>
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-8 md:py-12">
        <div className="mx-auto max-w-[1240px] px-5 md:px-6">
          <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-950">
            Bản minh họa — dữ liệu mẫu (chưa kết nối dữ liệu doanh nghiệp thật).
          </div>
          <div className="mb-2 max-w-2xl">
            <span className="eyebrow">PORTAL DEMO (PHASE 1)</span>
            <h1 className="section-title mt-2">Cổng khách hàng PML Tax</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Dùng thử với mã số thuế mẫu <strong>0312345678</strong> để xem danh sách hồ sơ theo kỳ, chứng từ đã tiếp nhận và luồng trao đổi với chuyên viên.
            </p>
          </div>
        </div>
        <ClientPortalLookup />
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  )
}
