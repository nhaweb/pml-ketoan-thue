import { ArrowRight, Check, ShieldCheck } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Footer, Header } from '@/components/sections/site-chrome'
import { commitments, workflowSteps } from '@/content/commitments'
import { site } from '@/content/site'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: `Cam kết & Bảo mật dữ liệu | ${site.brand}`,
  description:
    'Phạm vi hợp đồng, cơ chế xử lý sai sót, bảo mật chứng từ và quy trình phối hợp 4 bước tại PML Tax.',
  path: '/cam-ket',
})

export default function CamKetPage() {
  return (
    <>
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <div className="mx-auto max-w-[1240px] space-y-10 px-5 md:px-6">
          <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 md:grid-cols-[1.1fr_.9fr] md:p-8">
            <div>
              <span className="eyebrow">CHUẨN MỰC DỊCH VỤ</span>
              <h1 className="section-title mt-2">Cam kết &amp; bảo mật dữ liệu</h1>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Mọi quyền lợi, phạm vi công việc và trách nhiệm bảo mật hồ sơ được quy định rõ bằng văn bản trước khi triển khai.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <Image
                src="/images/tax-audit.jpg"
                alt="Kiểm soát sổ sách và bảo mật chứng từ kế toán tại PML Tax"
                width={520}
                height={340}
                sizes="(max-width: 768px) 100vw, 460px"
                className="h-52 w-full object-cover"
              />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {commitments.map((item) => (
              <article key={item.key} className="rounded-3xl border border-slate-200 bg-white p-6">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-base font-extrabold text-[#0B2545]">{item.title}</h2>
                  <ShieldCheck size={18} className="shrink-0 text-[#0F766E]" />
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-600">{item.summary}</p>
                <ul className="mt-4 grid gap-2 text-xs text-slate-700">
                  {item.details.map((d) => (
                    <li key={d} className="flex gap-2">
                      <Check size={14} className="mt-0.5 shrink-0 text-[#0F766E]" />
                      {d}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
            <h2 className="text-xl font-extrabold text-[#0B2545]">Quy trình phối hợp 4 bước</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {workflowSteps.map(([num, title, desc]) => (
                <div key={num} className="rounded-2xl bg-slate-50 p-4">
                  <span className="font-mono text-[13px] font-bold text-[#0F766E]">BƯỚC {num}</span>
                  <h3 className="mt-2 text-sm font-extrabold text-[#0B2545]">{title}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/lien-he#bao-gia"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0F766E] px-5 text-xs font-bold text-white hover:bg-[#115E59]"
              >
                Nhận tư vấn hợp đồng mẫu <ArrowRight size={14} />
              </Link>
              <Link
                href="/chinh-sach-bao-mat"
                className="inline-flex min-h-11 items-center rounded-xl border border-slate-200 px-5 text-xs font-bold text-[#0B2545] hover:bg-slate-50"
              >
                Xem Chính sách bảo mật
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
