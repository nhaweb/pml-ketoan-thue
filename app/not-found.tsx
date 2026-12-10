import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Footer, Header } from '@/components/sections/site-chrome'

export default function NotFound() {
  return (
    <>
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-20">
        <div className="mx-auto max-w-[600px] rounded-3xl border border-slate-200 bg-white p-8 text-center">
          <span className="eyebrow">404</span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0B2545]">Không tìm thấy trang</h1>
          <p className="mt-3 text-sm text-slate-600">
            Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0F766E] px-5 text-xs font-bold text-white hover:bg-[#115E59]"
          >
            <ArrowLeft size={14} /> Về trang chủ PML Tax
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
