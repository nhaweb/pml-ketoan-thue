import { ArrowRight, Award, CheckCircle2, Users } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Footer, Header } from '@/components/sections/site-chrome'
import { about } from '@/content/about'
import { site } from '@/content/site'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: `Giới thiệu & Đội ngũ | ${site.brand}`,
  description: `Tìm hiểu về ${site.legalName.value}, giá trị cốt lõi và cam kết đồng hành cùng doanh nghiệp Việt.`,
  path: '/ve-chung-toi',
})

export default function VeChungToiPage() {
  const isProd = process.env.NODE_ENV === 'production'
  const stats = about.stats.filter((s) => s.verified)
  const team = about.team.filter((m) => !isProd || m.verified)
  const certs = about.certifications.filter((c) => !isProd || c.verified)

  return (
    <>
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <div className="mx-auto max-w-[1240px] space-y-10 px-5 md:px-6">
          <section className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 md:grid-cols-[1.15fr_.85fr] md:p-10">
            <div>
              <span className="eyebrow">VỀ CHÚNG TÔI</span>
              <h1 className="section-title mt-2">Giới thiệu {site.brand}</h1>
              <div className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                {about.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {stats.length > 0 && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {stats.map((st) => (
                    <div key={st.label} className="rounded-2xl bg-[#f2faf9] p-4">
                      <span className="text-[13px] font-semibold text-slate-600">{st.label}</span>
                      <strong className="mt-1 block text-base font-extrabold text-[#0F766E]">
                        {st.value}
                      </strong>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <Image
                src="/images/hero-advisory.jpg"
                alt={`Đội ngũ tư vấn thuế ${site.brand} trao đổi cùng khách hàng doanh nghiệp`}
                width={560}
                height={375}
                sizes="(max-width: 768px) 100vw, 480px"
                className="h-64 w-full object-cover md:h-80"
              />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-[#0B2545]">Giá trị cốt lõi</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {about.values.map((v) => (
                <div key={v.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <CheckCircle2 size={20} className="text-[#0F766E]" />
                  <h3 className="mt-3 text-sm font-extrabold text-[#0B2545]">{v.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600">{v.text}</p>
                </div>
              ))}
            </div>
          </section>

          {team.length > 0 && (
            <section>
              <div className="flex items-center gap-2">
                <Users size={20} className="text-[#0F766E]" />
                <h2 className="text-2xl font-extrabold text-[#0B2545]">Đội ngũ phụ trách</h2>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {team.map((member) => (
                  <article key={member.name} className="rounded-2xl border border-slate-200 bg-white p-5">
                    {!member.verified && (
                      <span className="mb-2 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[13px] font-bold text-amber-900">
                        Placeholder (dev)
                      </span>
                    )}
                    <div className="flex items-center gap-3">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#0B2545] text-sm font-bold text-white">
                        {member.name.slice(0, 2).toUpperCase()}
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold text-[#0B2545]">{member.name}</h3>
                        <p className="text-xs text-[#0F766E]">{member.role}</p>
                      </div>
                    </div>
                    {member.bio && <p className="mt-3 text-xs leading-5 text-slate-600">{member.bio}</p>}
                  </article>
                ))}
              </div>
            </section>
          )}

          {certs.length > 0 && (
            <section>
              <div className="flex items-center gap-2">
                <Award size={20} className="text-[#0F766E]" />
                <h2 className="text-2xl font-extrabold text-[#0B2545]">Chứng chỉ &amp; Giấy phép</h2>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {certs.map((cert) => (
                  <div key={cert.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                    {!cert.verified && (
                      <span className="mb-2 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[13px] font-bold text-amber-900">
                        Placeholder (dev)
                      </span>
                    )}
                    <h3 className="text-sm font-bold text-[#0B2545]">{cert.title}</h3>
                    {cert.issuer && <p className="mt-1 text-xs text-slate-600">{cert.issuer}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#0B2545] p-7 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-extrabold">Cần trao đổi trực tiếp với chuyên viên?</h2>
              <p className="mt-1 text-xs text-slate-300">
                Đặt lịch tư vấn ban đầu miễn phí theo nhu cầu thực tế của doanh nghiệp.
              </p>
            </div>
            <Link
              href="/lien-he#bao-gia"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#0F766E] px-5 text-xs font-bold text-white hover:bg-[#115E59]"
            >
              Nhận báo giá <ArrowRight size={14} />
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
