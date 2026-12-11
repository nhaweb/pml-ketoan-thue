import type { Metadata } from 'next'
import { Footer, Header } from '@/components/sections/site-chrome'
import { privacyPolicy } from '@/content/legal/privacy'
import { site } from '@/content/site'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: `Chính sách bảo mật | ${site.brand}`,
  description: `Chính sách bảo vệ dữ liệu cá nhân theo Luật 91/2025/QH15 và Nghị định 356/2025/NĐ-CP tại ${site.brand}.`,
  path: '/chinh-sach-bao-mat',
})

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <div className="mx-auto max-w-[820px] rounded-3xl border border-slate-200 bg-white p-6 md:p-10">
          <span className="eyebrow">PHÁP LÝ · LUẬT BVDLCN 91/2025/QH15</span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0B2545]">Chính sách bảo mật</h1>
          <p className="mt-2 text-xs text-slate-500">
            Ngày hiệu lực: {privacyPolicy.effectiveDate} · Cập nhật lần cuối:{' '}
            {privacyPolicy.lastUpdated}
          </p>
          <div className="mt-6 space-y-6 text-sm leading-7 text-slate-700">
            {privacyPolicy.sections.map((sec) => (
              <section key={sec.title}>
                <h2 className="text-base font-extrabold text-[#0B2545]">{sec.title}</h2>
                <div className="mt-2 space-y-2">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
