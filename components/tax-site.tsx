'use client'

import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  BookOpenCheck,
  Building2,
  Calculator,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Download,
  FileText,
  Landmark,
  Quote,
  ReceiptText,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { DeadlineCountdown } from '@/components/motion/deadline-countdown'
import { Reveal } from '@/components/motion/reveal'
import { LeadForm } from '@/components/forms/lead-form'
import { ClientPortalLookup } from '@/components/portal/portal-preview'
import { Footer, Header } from '@/components/sections/site-chrome'
import { CitVatCalculator, FeeCalculator, PitCalculator } from '@/components/tools/calculators'
import { FAQS } from '@/content/faq'
import { PLANS } from '@/content/plans'
import { proofData } from '@/content/proof'
import { SERVICE_GROUPS, SERVICES } from '@/content/services'
import { site } from '@/content/site'
import { formatMoney } from '@/lib/format'

const consultationHref = '#bao-gia'

const serviceIconMap = {
  'ke-toan-tron-goi': Calculator,
  'thanh-lap-chuyen-doi': Landmark,
  'quyet-toan-hoan-thue': BookOpenCheck,
  'hoa-don-dien-tu': ReceiptText,
  'giai-the-tam-ngung': FileText,
  'bhxh-bang-luong': ClipboardCheck,
} as const

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#f6f9fc]" id="hero">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 -top-24 size-[440px] rounded-full bg-teal-100/60 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1240px] items-start gap-8 px-5 py-9 md:px-6 md:py-14 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:gap-14 lg:py-16">
        <div className="lg:pt-5">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/85 px-3.5 py-2 text-[13px] font-bold text-[#0F766E]">
            <span className="size-1.5 rounded-full bg-[#0F766E]" />
            KẾ TOÁN THUẾ CHO DOANH NGHIỆP VIỆT
          </div>
          <h1 className="max-w-[660px] text-[36px] font-extrabold leading-[1.12] tracking-[-.045em] text-[#0B2545] sm:text-5xl lg:text-[56px]">
            Kế toán thuế trọn gói, <span className="text-[#0F766E]">vững tâm</span> phát triển doanh nghiệp.
          </h1>
          <p className="mt-4 max-w-[570px] text-[17px] leading-[1.65] text-slate-700">
            Giải pháp kế toán thuế minh bạch cho doanh nghiệp và hộ kinh doanh — đúng hạn, đúng quy định, tối ưu vận hành.
          </p>
          <div className="mt-5 grid gap-2.5 text-[15px] font-semibold text-[#173752] sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Check className="text-[#0F766E]" size={17} />
              Kiểm soát chi phí kế toán
            </div>
            <div className="flex items-center gap-2">
              <Check className="text-[#0F766E]" size={17} />
              Hỗ trợ giải trình theo ủy quyền
            </div>
            <div className="flex items-center gap-2 sm:col-span-2">
              <Check className="text-[#0F766E]" size={17} />
              Phạm vi công việc và trách nhiệm rõ trong hợp đồng
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200 pt-4 text-sm font-semibold text-slate-700">
            <span className="flex items-center gap-2">
              <Check size={14} className="text-[#0F766E]" /> Hạch toán định kỳ
            </span>
            <span className="flex items-center gap-2">
              <Check size={14} className="text-[#0F766E]" /> Báo cáo minh bạch
            </span>
            <Link
              href="/ho-kinh-doanh"
              className="inline-flex items-center gap-1 text-[#0F766E] underline underline-offset-2"
            >
              Giải pháp Hộ kinh doanh 2026 <ArrowUpRight size={14} />
            </Link>
          </div>
          <DeadlineCountdown />
          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
            <Image
              src="/images/hero-advisory.jpg"
              alt="Chuyên viên tư vấn thuế PML Tax trao đổi trực tiếp cùng đại diện doanh nghiệp"
              width={600}
              height={360}
              sizes="(max-width: 1024px) 100vw, 560px"
              priority
              className="h-48 w-full object-cover sm:h-56"
            />
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 text-[13px]">
              <span className="font-bold text-[#0B2545]">Tư vấn trực tiếp &amp; đồng hành 1-1</span>
              <span className="text-slate-600">{site.workingHours.label}</span>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -right-3 -top-3 z-10 hidden rounded-xl border border-white bg-white px-3 py-2 shadow-lg shadow-slate-900/5 sm:block">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0B2545]">
              <span className="grid size-8 place-items-center rounded-lg bg-teal-50 text-[#0F766E]">
                <ShieldCheck size={17} />
              </span>
              Rõ ràng từng hạng mục
            </div>
          </div>
          <LeadForm sourcePage="/" />
        </div>
      </div>
    </section>
  )
}

function ProofSection() {
  const isProd = process.env.NODE_ENV === 'production'
  const visibleTestimonials = proofData.testimonials.filter((item) => !isProd || item.verified)
  const showCaseStudy = !isProd || proofData.caseStudy.verified
  const visibleLogos = proofData.clientLogos.filter((l) => !isProd || l.verified)

  if (isProd && visibleTestimonials.length === 0 && !showCaseStudy && visibleLogos.length === 0) {
    return null
  }

  return (
    <Reveal>
      <section id="proof" className="border-y border-slate-200/80 bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1240px] px-5 md:px-6">
        <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-[#f8fafc] p-6 md:grid-cols-[1.15fr_.85fr] md:p-8">
          <div>
            <span className="eyebrow">NĂNG LỰC &amp; KHÁCH HÀNG ĐỒNG HÀNH</span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B2545] md:text-3xl">
              Chuẩn mực đại lý thuế, minh bạch từng hồ sơ
            </h2>
            <p className="mt-3 text-[15px] leading-6 text-slate-600">
              {site.legalName.value}
              {site.taxCode.show ? ` (MST ${site.taxCode.value})` : ''}
              {site.license.show ? ` · ${site.license.value}` : ''}. Mọi nghiệp vụ đều có hợp đồng phạm vi công việc và quy trình kiểm soát chứng từ nhiều lớp.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {showCaseStudy && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0F766E]">
                      <Building2 size={15} /> Case study
                    </span>
                    {proofData.caseStudy.isIllustrative && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[13px] font-bold text-amber-900">
                        Ví dụ minh họa
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[#0B2545]">{proofData.caseStudy.title}</p>
                  <p className="mt-1 text-[13px] leading-5 text-slate-600">
                    {proofData.caseStudy.summary}
                  </p>
                </div>
              )}
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0F766E]">
                  <BadgeCheck size={15} /> Cam kết hành nghề
                </span>
                <p className="mt-1.5 text-sm font-bold text-[#0B2545]">
                  Bảo mật dữ liệu &amp; đại diện giải trình theo ủy quyền
                </p>
                <p className="mt-1 text-[13px] leading-5 text-slate-600">
                  Không tự ý hạch toán chứng từ thiếu căn cứ; thông báo sớm mọi khoản phát sinh ngoài gói.
                </p>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <Image
              src="/images/tax-audit.jpg"
              alt="Hồ sơ sổ sách kế toán và bảng biểu tài chính được rà soát định kỳ tại PML Tax"
              width={560}
              height={375}
              sizes="(max-width: 768px) 100vw, 460px"
              className="h-56 w-full object-cover md:h-64"
            />
            <div className="flex items-center justify-between gap-3 px-4 py-3 text-[13px]">
              <span className="font-bold text-[#0B2545]">Văn phòng tư vấn trực tiếp</span>
              <span className="text-slate-600">{site.workingHours.label}</span>
            </div>
          </div>
        </div>

        {visibleLogos.length > 0 && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-[#f8fafc] py-4">
            <div className="logo-marquee-track items-center px-4">
              {[...visibleLogos, ...visibleLogos].map((logo, idx) => (
                <div key={`${logo.name}-${idx}`} className="flex shrink-0 items-center gap-2 text-sm font-bold text-slate-700">
                  <Image src={logo.logoUrl} alt={logo.name} width={110} height={32} className="h-8 w-auto object-contain" />
                </div>
              ))}
            </div>
          </div>
        )}

        {visibleTestimonials.length > 0 && (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {visibleTestimonials.map((item) => (
              <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <Quote size={18} className="text-[#0F766E]" />
                  {item.isIllustrative && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[13px] font-bold text-amber-900">
                      Ví dụ minh họa
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-700">&ldquo;{item.quote}&rdquo;</p>
                <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#0B2545] text-[13px] font-bold text-white">
                    {item.initials}
                  </span>
                  <div>
                    <strong className="block text-sm text-[#0B2545]">{item.name}</strong>
                    <span className="text-[13px] text-slate-600">{item.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      </section>
    </Reveal>
  )
}

function ServiceTabs() {
  const [active, setActive] = useState(0)
  const currentGroup = SERVICE_GROUPS[active]
  const items = SERVICES.filter((s) => s.group === currentGroup.key)

  return (
    <section id="services" className="section-wrap">
      <div className="section-heading">
        <div>
          <span className="eyebrow">DỊCH VỤ CỦA CHÚNG TÔI</span>
          <h2 className="section-title">
            Đồng hành ở mọi <span className="text-[#0F766E]">giai đoạn</span>
          </h2>
        </div>
        <a href="#bao-gia" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#0F766E]">
          Nhận tư vấn dịch vụ <ArrowRight size={16} />
        </a>
      </div>

      <div className="service-tabs-wrap mt-6">
        <div
          role="tablist"
          aria-label="Dịch vụ theo vòng đời doanh nghiệp"
          className="flex gap-2 overflow-x-auto pb-2"
        >
          {SERVICE_GROUPS.map((group, index) => (
            <button
              key={group.key}
              type="button"
              id={`service-tab-${index}`}
              role="tab"
              aria-selected={active === index}
              aria-controls="service-panel"
              onClick={() => setActive(index)}
              className={`min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-xl px-4 text-sm font-bold transition ${
                active === index
                  ? 'bg-[#0B2545] text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>
      </div>

      <div
        id="service-panel"
        role="tabpanel"
        aria-labelledby={`service-tab-${active}`}
        className="mt-4 grid gap-4 md:grid-cols-3"
      >
        {items.map((item) => {
          const Icon = serviceIconMap[item.slug as keyof typeof serviceIconMap] ?? Banknote
          return (
              <article key={item.slug} className="service-card flex flex-col justify-between">
              <div>
                <span className="icon-tile">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 text-[17px] font-bold text-[#0B2545]">{item.title}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{item.summary}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                <strong className="text-sm text-[#0F766E]">
                  {item.priceLabel ?? (item.fromPrice ? `Từ ${formatMoney(item.fromPrice)}` : 'Báo giá theo hồ sơ')}
                </strong>
                <Link
                  href={`/dich-vu/${item.slug}`}
                  className="inline-flex min-h-11 items-center gap-1 rounded-xl px-2.5 text-[13px] font-bold text-[#0B2545] hover:bg-teal-50 hover:text-[#0F766E]"
                >
                  Chi tiết <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function TaxTools() {
  return (
    <section id="tools" className="bg-[#f6f9fc] py-16 md:py-20">
      <div className="mx-auto max-w-[1240px] px-5 md:px-6">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CÔNG CỤ TỰ PHỤC VỤ</span>
            <h2 className="section-title">
              Minh bạch từ <span className="text-[#0F766E]">con số đầu tiên</span>
            </h2>
            <p className="mt-3 max-w-xl text-[17px] leading-[1.65] text-slate-600">
              Ước tính nhanh chi phí kế toán, thuế TNCN (biểu 2026), TNDN và GTGT — rõ ràng trước khi bạn quyết định.
            </p>
          </div>
          <span className="hidden rounded-2xl bg-white p-4 text-[#0F766E] shadow-sm sm:block">
            <Sparkles size={23} />
          </span>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <FeeCalculator />
          <PitCalculator />
          <CitVatCalculator />
        </div>
      </div>
    </section>
  )
}

function PricingTable() {
  const [annual, setAnnual] = useState(false)
  return (
    <section id="pricing" className="bg-[#f6f9fc] py-16 md:py-20">
      <div className="mx-auto max-w-[1240px] px-5 md:px-6">
        <div className="text-center">
          <span className="eyebrow">BẢNG GIÁ MINH BẠCH</span>
          <h2 className="section-title mt-2">
            Chọn gói phù hợp với <span className="text-[#0F766E]">bạn</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[17px] leading-[1.65] text-slate-600">
            Không phí ẩn. Chi phí được xác nhận theo quy mô và nghiệp vụ thực tế.
          </p>
          <div
            role="group"
            aria-label="Chu kỳ thanh toán"
            className="mx-auto mt-6 inline-flex items-center gap-1 rounded-xl bg-white p-1 shadow-sm"
          >
            <button
              type="button"
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
              className={`min-h-11 cursor-pointer rounded-lg px-4 text-sm font-bold ${
                !annual ? 'bg-[#0B2545] text-white' : 'text-slate-700'
              }`}
            >
              Theo quý
            </button>
            <button
              type="button"
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
              className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-4 text-sm font-bold ${
                annual ? 'bg-[#0B2545] text-white' : 'text-slate-700'
              }`}
            >
              Theo năm <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[13px] text-amber-900">-15%</span>
            </button>
          </div>
        </div>
        <div className="mt-9 grid items-stretch gap-4 lg:grid-cols-3">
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
                <span className="absolute -top-3.5 left-6 rounded-full bg-[#0F766E] px-3 py-1 text-[13px] font-bold text-white">
                  PHỔ BIẾN NHẤT
                </span>
              )}
              <h3 className="text-lg font-extrabold text-[#0B2545]">{plan.name}</h3>
              <p className="mt-1 min-h-10 text-sm leading-5 text-slate-600">{plan.audience}</p>
              <p className="mt-5 text-[28px] font-extrabold tracking-tight text-[#0B2545] tabular-nums">
                {plan.pricePerMonth ? formatMoney(plan.pricePerMonth * (annual ? 0.85 : 1)) : 'Liên hệ'}
                <span className="text-sm font-semibold text-slate-500"> / tháng</span>
              </p>
              <p className="mt-1 text-[13px] text-slate-600">
                {annual ? 'Thanh toán theo năm, đã áp dụng ưu đãi 15%' : 'Thanh toán theo quý'}
              </p>
              <a
                href={consultationHref}
                className={`mt-5 flex min-h-11 items-center justify-center gap-2 rounded-xl text-[15px] font-bold ${
                  plan.popular
                    ? 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                    : 'border border-slate-200 text-[#0B2545] hover:bg-slate-50'
                }`}
              >
                Nhận tư vấn <ArrowRight size={14} />
              </a>
              <div className="my-5 border-t border-slate-100" />
              <p className="mb-3 text-[13px] font-bold uppercase tracking-wider text-slate-600">
                Gói dịch vụ gồm
              </p>
              <ul className="grid gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm text-slate-700">
                    <Check size={15} className="mt-0.5 shrink-0 text-[#0F766E]" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-4 text-center text-[13px] text-slate-600">
          Mức phí tham khảo áp dụng cho quy mô chứng từ tiêu chuẩn. Giá chưa bao gồm VAT (nếu có).
        </p>
      </div>
    </section>
  )
}

const taxDeadlinesPreview = [
  ['Kê khai GTGT & TNCN theo tháng', 'Ngày 20 tháng tiếp theo', 'Doanh nghiệp kê khai theo tháng'],
  ['Kê khai GTGT & TNCN theo quý', 'Ngày cuối tháng đầu quý sau', 'Doanh nghiệp nhỏ & vừa kê khai quý'],
  ['Tạm nộp thuế TNDN quý', 'Ngày 30 tháng đầu quý sau', 'Đối chiếu tỷ lệ tạm nộp theo Luật QLT hiệu lực từ 01/07/2026'],
  ['BCTC & Quyết toán thuế TNDN/TNCN', 'Ngày cuối tháng thứ 3 năm sau', 'Áp dụng theo năm dương lịch'],
] as const

function downloadChecklist() {
  const content = [
    'CHECKLIST NGHĨA VỤ THUẾ DOANH NGHIỆP (THAM KHẢO) - PML TAX',
    '================================================================',
    '1. Hàng tháng/quý:',
    '   - Tập hợp hóa đơn đầu vào, đầu ra hợp lệ và sao kê ngân hàng.',
    '   - Đối chiếu chứng từ thanh toán không dùng tiền mặt.',
    '   - Nộp tờ khai thuế GTGT, TNCN đúng hạn.',
    '2. Cuối năm tài chính:',
    '   - Kiểm kê quỹ tiền mặt, hàng tồn kho, công nợ.',
    '   - Lập Báo cáo tài chính, Quyết toán thuế TNDN & TNCN.',
  ].join('\n')

  const file = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = 'checklist-nghia-vu-thue-an-tin.txt'
  link.click()
  URL.revokeObjectURL(url)
}

function ProcessAndFaq() {
  const [open, setOpen] = useState<number | null>(0)
  const steps = [
    ['01', 'Tiếp nhận & khảo sát', 'Tìm hiểu mô hình, quy mô và nhu cầu thực tế.'],
    ['02', 'Ký hợp đồng & bàn giao', 'Thống nhất phạm vi dịch vụ, thiết lập quy trình chứng từ online.'],
    ['03', 'Hạch toán & kê khai', 'Thực hiện nghiệp vụ định kỳ, cập nhật tiến độ minh bạch.'],
    ['04', 'Báo cáo & quyết toán', 'Lập BCTC, bàn giao hồ sơ và hỗ trợ quyết toán cuối năm.'],
  ]

  return (
    <>
      <section id="guide" className="section-wrap">
        <div className="text-center">
          <span className="eyebrow">QUY TRÌNH PHỐI HỢP</span>
          <h2 className="section-title mt-2">
            Rõ ràng trong từng <span className="text-[#0F766E]">bước</span>
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([num, title, desc], index) => (
            <div key={num} className="relative rounded-2xl border border-slate-200 bg-white p-5">
              {index < 3 && (
                <ChevronRight
                  className="absolute -right-3 top-7 z-10 hidden rounded-full bg-white text-[#0F766E] lg:block"
                  size={23}
                />
              )}
              <span className="font-mono text-[13px] font-bold tracking-widest text-[#0F766E]">
                BƯỚC {num}
              </span>
              <h3 className="mt-4 text-base font-extrabold text-[#0B2545]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="icon-tile">
                <CalendarClock size={20} />
              </span>
              <div>
                <h3 className="text-base font-extrabold text-[#0B2545]">
                  Lịch nộp tờ khai &amp; Checklist nghĩa vụ thuế
                </h3>
                <p className="text-sm text-slate-600">
                  Lọc theo loại hình &amp; xuất lịch nhắc `.ics` tại trang Lịch thuế cá nhân hóa.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/lich-thue"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0B2545] px-4 text-sm font-bold text-white hover:bg-slate-800"
              >
                Lịch thuế cá nhân hóa (.ics) <ArrowRight size={14} />
              </Link>
              <button
                type="button"
                onClick={downloadChecklist}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 text-sm font-bold text-[#0F766E] transition hover:bg-teal-100"
              >
                <Download size={15} /> Tải Checklist (.txt)
              </button>
            </div>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <caption className="sr-only">Các mốc nộp tờ khai thuế định kỳ</caption>
              <thead>
                <tr className="border-b border-slate-200 text-slate-600">
                  <th className="py-2.5 pr-4 font-bold">Nghĩa vụ kê khai</th>
                  <th className="py-2.5 pr-4 font-bold">Hạn nộp cơ bản</th>
                  <th className="py-2.5 font-bold">Ghi chú áp dụng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {taxDeadlinesPreview.map(([task, due, note]) => (
                  <tr key={task}>
                    <td className="py-3 pr-4 font-semibold text-[#0B2545]">{task}</td>
                    <td className="py-3 pr-4 font-bold text-[#0F766E]">{due}</td>
                    <td className="py-3 text-slate-600">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:p-6">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-amber-800">
            <ShieldCheck size={24} />
          </span>
          <div>
            <h3 className="text-base font-extrabold text-[#0B2545]">Cam kết trách nhiệm &amp; bảo mật</h3>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              Trách nhiệm xử lý sai sót, cơ chế bồi thường (nếu có) được quy định rõ trong hợp đồng; hồ sơ khách hàng được bảo mật theo chính sách dịch vụ.
            </p>
          </div>
          <Link href="/cam-ket" className="inline-flex min-h-11 shrink-0 items-center text-sm font-bold text-amber-900">
            Tìm hiểu cam kết <ArrowRight className="ml-1" size={14} />
          </Link>
        </div>
      </section>

      <section id="faq" className="bg-[#f6f9fc] py-16">
        <div className="mx-auto grid max-w-[1000px] gap-10 px-5 md:grid-cols-[.7fr_1.3fr] md:px-6">
          <div>
            <span className="eyebrow">GIẢI ĐÁP THẮC MẮC</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B2545]">
              Câu hỏi thường gặp
            </h2>
            <p className="mt-3 text-[17px] leading-[1.65] text-slate-600">
              Thông tin rõ ràng giúp bạn chủ động hơn trong mỗi quyết định.
            </p>
            <a href={consultationHref} className="mt-3 inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-[#0F766E]">
              Hỏi chuyên viên <ArrowRight size={14} />
            </a>
          </div>
          <div className="grid content-start gap-2">
            {FAQS.map((item, index) => (
              <div key={item.id} className="rounded-xl border border-slate-200 bg-white px-4">
                <button
                  type="button"
                  id={`faq-question-${index}`}
                  onClick={() => setOpen(open === index ? null : index)}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-[15px] font-bold leading-6 text-[#0B2545]"
                  aria-expanded={open === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  {item.question}
                  <ChevronDown
                    size={16}
                    className={`shrink-0 text-slate-500 transition ${open === index ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  hidden={open !== index}
                >
                  <p className="pb-4 pr-7 text-sm leading-6 text-slate-700">{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default function TaxSite() {
  return (
    <>
      <Header isHome />
      <main id="main-content">
        <HeroSection />
        <ProofSection />
        <Reveal>
          <ServiceTabs />
        </Reveal>
        <Reveal>
          <TaxTools />
        </Reveal>
        <Reveal>
          <ClientPortalLookup />
        </Reveal>
        <Reveal>
          <PricingTable />
        </Reveal>
        <Reveal>
          <ProcessAndFaq />
        </Reveal>
        <Reveal>
          <section className="bg-white py-14">
            <div className="mx-auto flex max-w-[1040px] flex-col items-start justify-between gap-6 rounded-[28px] bg-[#0B2545] p-7 sm:flex-row sm:items-center sm:p-10">
              <div>
                <span className="text-[13px] font-bold uppercase tracking-[.14em] text-[#5EEAD4]">
                  BẮT ĐẦU ĐƠN GIẢN
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white">
                  Sẵn sàng an tâm về sổ sách?
                </h2>
                <p className="mt-2 text-[15px] text-slate-300">
                  Yêu cầu tư vấn phù hợp với quy mô doanh nghiệp của bạn.
                </p>
              </div>
              <a
                href={consultationHref}
                className="flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#0F766E] px-5 text-[15px] font-bold text-white hover:bg-[#115E59]"
              >
                Nhận báo giá <ArrowRight size={15} />
              </a>
            </div>
          </section>
        </Reveal>
      </main>
      <Footer />
    </>
  )
}
