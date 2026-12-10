import { ArrowLeft, CheckCircle2, Clock3, FileText, MessageSquare } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { TicketReplyForm } from '@/components/portal/ticket-reply-form'
import { Footer, Header, MobileStickyCta } from '@/components/sections/site-chrome'
import { portalRepository } from '@/lib/portal/demo-repository'
import { siteConfig } from '@/lib/site-config'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  return {
    title: `Hồ sơ ${id} | ${siteConfig.brandName}`,
    alternates: { canonical: `/cong-khach-hang/ho-so/${id}` },
  }
}

export default async function HoSoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const item = await portalRepository.getCaseById(id)
  if (!item) notFound()

  return (
    <>
      <Header isHome={false} />
      <main id="main-content" className="bg-[#f6f9fc] py-12 md:py-16">
        <div className="mx-auto max-w-[1000px] space-y-6 px-5 md:px-6">
          <Link
            href="/cong-khach-hang/ho-so"
            className="inline-flex min-h-11 items-center gap-2 text-xs font-bold text-[#0F766E] hover:underline"
          >
            <ArrowLeft size={14} /> Quay lại danh sách hồ sơ
          </Link>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
            <span className="eyebrow">
              {item.period} · MST {item.taxCode}
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-[#0B2545] md:text-3xl">
              {item.title}
            </h1>
            <p className="mt-1 text-xs text-slate-600">{item.companyName}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-4">
              {item.steps.map((step) => (
                <div key={step.key} className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F766E]">
                    {step.doneAt ? <CheckCircle2 size={14} /> : <Clock3 size={14} className="text-amber-700" />}
                    {step.doneAt ? 'Hoàn thành' : 'Đang thực hiện'}
                  </span>
                  <p className="mt-1 text-xs font-bold text-[#0B2545]">{step.label}</p>
                  {step.doneAt && <p className="mt-0.5 text-[10px] text-slate-500">{step.doneAt}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#0B2545]">
                <FileText size={16} className="text-[#0F766E]" /> Chứng từ trong kỳ
              </h2>
              <ul className="mt-4 grid gap-2.5">
                {item.documents.map((doc) => (
                  <li
                    key={doc.id}
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-semibold text-[#0B2545]">{doc.name}</span>
                    <span className="text-[11px] text-slate-500">{doc.uploadedAt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#0B2545]">
                <MessageSquare size={16} className="text-[#0F766E]" /> Trao đổi hồ sơ (Demo)
              </h2>
              <div className="mt-4 space-y-3">
                {item.tickets.length === 0 ? (
                  <p className="text-xs text-slate-600">Chưa có trao đổi nào trong kỳ này.</p>
                ) : (
                  item.tickets.map((tk) => (
                    <div key={tk.id} className="rounded-2xl border border-slate-200 p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-xs text-[#0B2545]">{tk.subject}</strong>
                        <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-[#0F766E]">
                          {tk.status}
                        </span>
                      </div>
                      <div className="mt-2 space-y-2">
                        {tk.messages.map((m, idx) => (
                          <div key={idx} className="rounded-xl bg-slate-50 p-2.5 text-[11px]">
                            <strong className="text-[#0B2545]">
                              {m.from === 'staff' ? 'Chuyên viên An Tín' : 'Khách hàng'}
                            </strong>{' '}
                            <span className="text-slate-400">· {m.at}</span>
                            <p className="mt-1 text-slate-700">{m.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
              <TicketReplyForm caseId={item.id} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  )
}
