import { ArrowLeft, CheckCircle2, MessageCircle, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Footer, Header } from '@/components/sections/site-chrome'
import { site } from '@/content/site'
import { CamOnTracker } from './tracker'

export const metadata: Metadata = {
  title: `Cảm ơn bạn đã liên hệ | ${site.brand}`,
  robots: { index: false, follow: false },
}

export default async function CamOnPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; service?: string; page?: string }>
}) {
  const { ref, service, page } = await searchParams
  const shortRef = ref ? ref.slice(0, 8) : 'AN-TIN'

  return (
    <>
      <CamOnTracker service={service || 'ke-toan-tron-goi'} page={page || '/'} />
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-16 md:py-24">
        <div className="mx-auto max-w-[640px] rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-teal-50 text-[#0F766E]">
            <CheckCircle2 size={28} />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-[#0B2545] md:text-3xl">
            Đã tiếp nhận yêu cầu tư vấn
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            Chúng tôi đã nhận yêu cầu (mã <strong>#{shortRef}</strong>). Chuyên viên sẽ liên hệ trong giờ làm việc ({site.workingHours.label}).
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={`tel:${site.hotline.tel}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0F766E] px-5 text-xs font-bold text-white hover:bg-[#115E59]"
            >
              <Phone size={15} /> Gọi {site.hotline.display}
            </a>
            <a
              href={site.zalo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-5 text-xs font-bold text-[#0B2545] hover:bg-slate-50"
            >
              <MessageCircle size={15} className="text-[#0F766E]" /> Nhắn Zalo
            </a>
          </div>

          <Link
            href="/"
            className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline"
          >
            <ArrowLeft size={14} /> Quay lại trang chủ
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
