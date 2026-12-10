'use client'

import { ArrowRight, Check, XCircle } from 'lucide-react'
import { useState } from 'react'
import { LeadForm } from '@/components/forms/lead-form'
import { FAQS } from '@/content/faq'
import { PLANS } from '@/content/plans'
import {
  addOns,
  bookkeepingTiers,
  exclusions,
  inclusions,
  paymentTerms,
  planPeriodDiscount,
  PRICING_UPDATED_AT,
  priceNote,
  surcharges,
} from '@/content/pricing'
import { formatMoney } from '@/lib/format'
import type { ServiceKey } from '@/lib/types'

export function PricingPageClient() {
  const [annual, setAnnual] = useState(false)
  const [sectorTab, setSectorTab] = useState<'dichvu_thuongmai' | 'xaydung_sanxuat'>(
    'dichvu_thuongmai',
  )

  function prefillLead(service: ServiceKey, companySize?: string, summary?: string) {
    window.dispatchEvent(
      new CustomEvent('antin:estimator', {
        detail: {
          sector: sectorTab === 'dichvu_thuongmai' ? 'Dịch vụ & Thương mại' : 'Xây dựng & Sản xuất',
          invoices: 0,
          fee: 0,
          service,
          companySize,
          summary,
        },
      }),
    )
    const formEl = document.getElementById('bao-gia')
    if (formEl) formEl.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="space-y-12">
      {/* 1. 3 Gói hiện có */}
      <section>
        <div className="text-center">
          <span className="eyebrow">CẬP NHẬT: {PRICING_UPDATED_AT}</span>
          <h1 className="section-title mt-2">Bảng giá dịch vụ kế toán thuế</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600">{priceNote}</p>
          <div
            role="group"
            aria-label="Chu kỳ thanh toán"
            className="mx-auto mt-6 inline-flex items-center gap-1 rounded-xl bg-white p-1 shadow-sm"
          >
            <button
              type="button"
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
              className={`min-h-11 cursor-pointer rounded-lg px-4 text-xs font-bold ${
                !annual ? 'bg-[#0B2545] text-white' : 'text-slate-700'
              }`}
            >
              Theo quý
            </button>
            <button
              type="button"
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
              className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-4 text-xs font-bold ${
                annual ? 'bg-[#0B2545] text-white' : 'text-slate-700'
              }`}
            >
              Theo năm{' '}
              <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] text-amber-900">
                -{Math.round(planPeriodDiscount.yearly * 100)}%
              </span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.key}
              className={`relative rounded-3xl border bg-white p-6 ${
                plan.popular
                  ? 'border-teal-400 shadow-[0_18px_50px_-30px_rgba(13,148,136,.45)]'
                  : 'border-slate-200'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-6 rounded-full bg-[#0F766E] px-3 py-1 text-[10px] font-bold text-white">
                  PHỔ BIẾN NHẤT
                </span>
              )}
              <h2 className="text-lg font-extrabold text-[#0B2545]">{plan.name}</h2>
              <p className="mt-1 min-h-10 text-xs leading-5 text-slate-600">{plan.audience}</p>
              <p className="mt-5 text-[28px] font-extrabold tracking-tight text-[#0B2545] tabular-nums">
                {plan.pricePerMonth
                  ? formatMoney(
                      plan.pricePerMonth * (annual ? 1 - planPeriodDiscount.yearly : 1),
                    )
                  : 'Liên hệ'}
                <span className="text-xs font-semibold text-slate-500"> / tháng</span>
              </p>
              <button
                type="button"
                onClick={() =>
                  prefillLead('ke-toan-tron-goi', undefined, `Quan tâm gói: ${plan.name}`)
                }
                className={`mt-5 flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-bold ${
                  plan.popular
                    ? 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                    : 'border border-slate-200 text-[#0B2545] hover:bg-slate-50'
                }`}
              >
                Nhận báo giá <ArrowRight size={14} />
              </button>
              <div className="my-5 border-t border-slate-100" />
              <ul className="grid gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2 text-xs text-slate-700">
                    <Check size={15} className="shrink-0 text-[#0F766E]" />
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Bảng giá theo số chứng từ × ngành */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-extrabold text-[#0B2545]">
              Bảng giá kế toán theo số lượng chứng từ
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Tham khảo theo số hóa đơn phát sinh hàng tháng (chưa bao gồm VAT).
            </p>
          </div>
          <div role="tablist" className="inline-flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              role="tab"
              aria-selected={sectorTab === 'dichvu_thuongmai'}
              onClick={() => setSectorTab('dichvu_thuongmai')}
              className={`min-h-11 cursor-pointer rounded-lg px-4 text-xs font-bold ${
                sectorTab === 'dichvu_thuongmai'
                  ? 'bg-[#0B2545] text-white'
                  : 'text-slate-700'
              }`}
            >
              Dịch vụ &amp; Thương mại
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sectorTab === 'xaydung_sanxuat'}
              onClick={() => setSectorTab('xaydung_sanxuat')}
              className={`min-h-11 cursor-pointer rounded-lg px-4 text-xs font-bold ${
                sectorTab === 'xaydung_sanxuat'
                  ? 'bg-[#0B2545] text-white'
                  : 'text-slate-700'
              }`}
            >
              Xây dựng &amp; Sản xuất
            </button>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-xs">
            <caption className="sr-only">Bảng giá kế toán theo số chứng từ</caption>
            <thead>
              <tr className="border-b border-slate-200 text-slate-600">
                <th className="py-3 pr-4 font-bold">Quy mô chứng từ</th>
                <th className="py-3 pr-4 font-bold">Phí tham khảo / tháng</th>
                <th className="py-3 text-right font-bold">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookkeepingTiers.map((tier) => {
                const amount = tier.price[sectorTab]
                return (
                  <tr key={tier.id}>
                    <td className="py-3.5 pr-4 font-semibold text-[#0B2545]">{tier.label}</td>
                    <td className="py-3.5 pr-4 font-bold tabular-nums text-[#0F766E]">
                      {amount !== null ? formatMoney(amount) : 'Báo giá riêng'}
                    </td>
                    <td className="py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          prefillLead(
                            'ke-toan-tron-goi',
                            tier.label,
                            `Yêu cầu báo giá theo quy mô: ${tier.label}`,
                          )
                        }
                        className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 px-3 text-xs font-bold text-[#0B2545] hover:border-[#0F766E] hover:text-[#0F766E]"
                      >
                        Nhận báo giá <ArrowRight size={13} />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Phụ phí & Dịch vụ lẻ */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-extrabold text-[#0B2545]">Phụ phí quy mô nhân sự &amp; đặc thù</h2>
          <ul className="mt-4 divide-y divide-slate-100 text-xs">
            {surcharges.employees.map((e) => (
              <li key={e.label} className="flex items-center justify-between py-3">
                <span className="font-semibold text-slate-700">{e.label}</span>
                <strong className="tabular-nums text-[#0B2545]">
                  {e.add !== null ? `+${formatMoney(e.add)}/tháng` : 'Báo giá riêng'}
                </strong>
              </li>
            ))}
            <li className="flex items-center justify-between py-3">
              <span className="font-semibold text-slate-700">{surcharges.revenueOver30bn.label}</span>
              <strong className="text-[#0B2545]">Báo giá riêng</strong>
            </li>
            <li className="flex items-center justify-between py-3">
              <span className="font-semibold text-slate-700">{surcharges.fdi.label}</span>
              <strong className="text-[#0B2545]">Báo giá riêng</strong>
            </li>
          </ul>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-extrabold text-[#0B2545]">Dịch vụ bổ sung &amp; trọn gói lẻ</h2>
          <div className="mt-4 divide-y divide-slate-100 text-xs">
            {addOns.map((item) => (
              <div key={item.slug} className="flex items-center justify-between gap-3 py-2.5">
                <div>
                  <strong className="block text-[#0B2545]">{item.title}</strong>
                  <span className="tabular-nums font-bold text-[#0F766E]">
                    Từ {formatMoney(item.fromPrice)}
                    {item.unit}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => prefillLead(item.slug, undefined, `Quan tâm: ${item.title}`)}
                  className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 px-3 font-bold text-[#0B2545] hover:border-[#0F766E] hover:text-[#0F766E]"
                >
                  Nhận báo giá
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 4. Đã bao gồm / Không bao gồm */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-extrabold text-[#0B2545]">Đã bao gồm trong gói</h2>
          <ul className="mt-4 grid gap-2.5 text-xs text-slate-700">
            {inclusions.map((inc) => (
              <li key={inc} className="flex gap-2">
                <Check size={15} className="mt-0.5 shrink-0 text-[#0F766E]" />
                {inc}
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-extrabold text-[#0B2545]">Không bao gồm (báo giá riêng)</h2>
          <ul className="mt-4 grid gap-2.5 text-xs text-slate-700">
            {exclusions.map((exc) => (
              <li key={exc} className="flex gap-2">
                <XCircle size={15} className="mt-0.5 shrink-0 text-amber-700" />
                {exc}
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-600">
            {paymentTerms.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </section>
      </div>

      {/* 5. FAQ về phí + Form */}
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.05fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-extrabold text-[#0B2545]">Câu hỏi thường gặp về chi phí</h2>
          <div className="mt-4 grid gap-3">
            {FAQS.slice(0, 3).map((faq) => (
              <div key={faq.id} className="rounded-2xl bg-slate-50 p-4">
                <h3 className="text-xs font-bold text-[#0B2545]">{faq.question}</h3>
                <p className="mt-1.5 text-xs leading-5 text-slate-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
        <LeadForm sourcePage="/bang-gia" />
      </div>
    </div>
  )
}
