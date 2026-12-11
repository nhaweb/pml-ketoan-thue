import { ArrowRight, BookOpen } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Footer, Header, MobileStickyCta } from '@/components/sections/site-chrome'
import { ARTICLES } from '@/content/articles'
import { site } from '@/content/site'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: `Tin tức & Cẩm nang thuế | ${site.brand}`,
  description:
    'Cập nhật chính sách thuế TNCN 2026, hướng dẫn hộ kinh doanh bỏ thuế khoán và checklist kiểm tra hóa đơn.',
  path: '/tin-tuc',
})

export default function TinTucPage() {
  return (
    <>
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <div className="mx-auto max-w-[1240px] px-5 md:px-6">
          <span className="eyebrow">KIẾN THỨC THUẾ &amp; KẾ TOÁN</span>
          <h1 className="section-title mt-2">Tin tức &amp; Cẩm nang nghiệp vụ</h1>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {ARTICLES.map((article) => (
              <article key={article.slug} className="service-card flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-bold text-[#0F766E]">
                    <BookOpen size={12} /> {article.category}
                  </span>
                  <h2 className="mt-4 text-base font-extrabold text-[#0B2545]">{article.title}</h2>
                  <p className="mt-2 text-xs leading-6 text-slate-600">{article.excerpt}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <span className="text-slate-500">
                    {article.publishedAt} · {article.readTime}
                  </span>
                  <Link
                    href={`/tin-tuc/${article.slug}`}
                    className="inline-flex min-h-11 items-center gap-1 font-bold text-[#0F766E]"
                  >
                    Đọc bài <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  )
}
