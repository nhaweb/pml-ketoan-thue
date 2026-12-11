import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Footer, Header, MobileStickyCta } from '@/components/sections/site-chrome'
import { ARTICLES, getArticleBySlug } from '@/content/articles'
import { site } from '@/content/site'
import { absoluteUrl, createPageMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return {}
  return createPageMetadata({
    title: `${article.title} | ${site.brand}`,
    description: article.excerpt,
    path: `/tin-tuc/${article.slug}`,
  })
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.excerpt,
      datePublished: article.publishedAt,
      dateModified: article.publishedAt,
      author: { '@type': 'Organization', name: site.brand },
      publisher: { '@type': 'Organization', name: site.legalName.value },
      mainEntityOfPage: absoluteUrl(`/tin-tuc/${article.slug}`),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Tin tức', item: absoluteUrl('/tin-tuc') },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: absoluteUrl(`/tin-tuc/${article.slug}`),
        },
      ],
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <article className="mx-auto max-w-[820px] px-5 md:px-6">
          <Link
            href="/tin-tuc"
            className="inline-flex min-h-11 items-center gap-2 text-xs font-bold text-[#0F766E] hover:underline"
          >
            <ArrowLeft size={14} /> Quay lại danh sách bài viết
          </Link>
          <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 md:p-10">
            <span className="eyebrow">
              {article.category} · {article.publishedAt}
            </span>
            <h1 className="mt-2 text-2xl font-extrabold leading-tight text-[#0B2545] md:text-3xl">
              {article.title}
            </h1>
            <p className="mt-3 text-sm leading-7 text-slate-600">{article.excerpt}</p>
            <div className="mt-8 space-y-6">
              {article.sections.map((sec) => (
                <section key={sec.heading}>
                  <h2 className="text-lg font-extrabold text-[#0B2545]">{sec.heading}</h2>
                  <div className="mt-2 space-y-3 text-sm leading-7 text-slate-700">
                    {sec.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  )
}
