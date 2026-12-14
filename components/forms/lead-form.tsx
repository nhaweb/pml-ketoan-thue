'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  MessageCircle,
  Phone,
  SlidersHorizontal,
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { site } from '@/content/site'
import { trackEvent } from '@/lib/analytics'
import { formatMoney } from '@/lib/format'
import { leadInputSchema, type LeadFormValues } from '@/lib/leads/schema'

export interface EstimatorPayload {
  sector: string
  invoices: number
  fee: number
  isAccountingFee?: boolean
  service?: LeadFormValues['service']
  companySize?: string
  summary?: string
}

const COMPANY_SIZES = [
  'Chưa phát sinh',
  '1–10 chứng từ/tháng',
  '11–30 chứng từ/tháng',
  '31–50 chứng từ/tháng',
  '51–100 chứng từ/tháng',
  '>100 chứng từ/tháng',
] as const

function SelectWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full min-w-0">
      {children}
      <ChevronDown
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
      />
    </div>
  )
}

export function LeadForm({
  sourcePage = '/',
  defaultService = 'ke-toan-tron-goi',
}: {
  sourcePage?: string
  defaultService?: LeadFormValues['service']
}) {
  const router = useRouter()
  const [serverStatus, setServerStatus] = useState<'idle' | 'dev-log' | 'error'>('idle')
  const [serverMessage, setServerMessage] = useState('')
  const [leadRef, setLeadRef] = useState('')
  const [showMore, setShowMore] = useState(false)
  const [estimator, setEstimator] = useState<EstimatorPayload | undefined>(undefined)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadInputSchema),
    mode: 'onBlur',
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      taxCodeOrCompany: '',
      service: defaultService,
      entityType: 'doanh-nghiep',
      companySize: '',
      preferredContact: 'zalo',
      callbackWindow: 'sang',
      message: '',
      website: '',
      formStartedAt: Date.now(),
      consent: undefined as unknown as true,
      source: { page: sourcePage },
    },
  })

  useEffect(() => {
    setValue('formStartedAt', Date.now())
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const qService = params.get('service')
      const qSize = params.get('size')
      if (qService) setValue('service', qService as LeadFormValues['service'])
      if (qSize) setValue('companySize', qSize)
    }

    const onEstimatorSelect = (event: Event) => {
      const detail = (event as CustomEvent<EstimatorPayload>).detail
      if (!detail) return
      setEstimator(detail)
      if (detail.service) setValue('service', detail.service)
      if (detail.companySize) setValue('companySize', detail.companySize)
      if (detail.summary) {
        setValue('message', detail.summary)
        setShowMore(true)
      }
      setValue('source', {
        page: sourcePage,
        estimator: { sector: detail.sector, invoices: detail.invoices, fee: detail.fee },
      })
    }
    window.addEventListener('pml:estimator', onEstimatorSelect)
    return () => window.removeEventListener('pml:estimator', onEstimatorSelect)
  }, [setValue, sourcePage])

  async function onSubmit(values: LeadFormValues) {
    setServerStatus('idle')
    setServerMessage('')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          source: {
            page: sourcePage,
            estimator: estimator
              ? { sector: estimator.sector, invoices: estimator.invoices, fee: estimator.fee }
              : undefined,
          },
        }),
      })
      const json = (await res.json()) as {
        ok: boolean
        id?: string
        mode?: string
        message: string
      }

      if (!res.ok || !json.ok) {
        setServerStatus('error')
        setServerMessage(
          json.message ||
            `Chưa thể gửi yêu cầu lúc này. Vui lòng gọi ${site.hotline.display} hoặc nhắn Zalo.`,
        )
        return
      }

      trackEvent('lead_submit', { service: values.service, page: sourcePage })
      setEstimator(undefined)
      reset()

      if (json.mode === 'dev-log') {
        setLeadRef(json.id ? json.id.slice(0, 8) : 'DEV')
        setServerMessage(json.message)
        setServerStatus('dev-log')
        return
      }

      const q = new URLSearchParams({
        ref: json.id ?? '',
        service: values.service,
        page: sourcePage,
      })
      router.push(`/cam-on?${q.toString()}`)
    } catch {
      setServerStatus('error')
      setServerMessage(
        `Lỗi kết nối mạng. Vui lòng gọi ${site.hotline.display} hoặc nhắn Zalo.`,
      )
    }
  }

  return (
    <form
      id="bao-gia"
      method="post"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="relative w-full min-w-0 rounded-[20px] border border-slate-200/90 bg-white p-6 shadow-[0_24px_80px_-42px_rgba(11,37,69,.28)] sm:p-7"
    >
      {/* Honeypot chống spam */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
        {...register('website')}
      />

      <div className="mb-5 border-b border-slate-100 pb-4">
        <span className="inline-flex rounded-full bg-teal-50 px-3 py-1 text-[13px] font-bold text-[#0F766E]">
          Tư vấn miễn phí · Phản hồi trong ngày
        </span>
        <h2 className="mt-2.5 text-xl font-extrabold tracking-tight text-[#0B2545]">
          Nhận báo giá phù hợp
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Điền thông tin cơ bản để chuyên viên tư vấn theo đúng quy mô hồ sơ.
        </p>
      </div>

      {estimator && (
        <div className="mb-4 rounded-xl border border-teal-200 bg-teal-50/70 px-3.5 py-2.5 text-[13px] text-[#0B2545]">
          {estimator.isAccountingFee ? (
            <>
              <strong>Đã đính kèm ước tính:</strong> {estimator.sector} · {estimator.invoices}{' '}
              hóa đơn ·{' '}
              <span className="font-bold text-[#0F766E] tabular-nums">
                {formatMoney(estimator.fee)}
              </span>
            </>
          ) : (
            <span>
              <strong>Đã đính kèm:</strong> {estimator.summary || estimator.sector}
            </span>
          )}
        </div>
      )}

      {serverStatus === 'dev-log' ? (
        <div role="status" className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-center">
          <span className="mx-auto grid size-11 place-items-center rounded-full bg-white text-[#0F766E]">
            <Check size={22} />
          </span>
          <p className="mt-2 inline-block rounded-full bg-amber-200/70 px-3 py-1 text-[13px] font-bold text-amber-950">
            {serverMessage}
          </p>
          <p className="mt-2 font-bold text-[#0B2545]">Mã tham chiếu dev: #{leadRef}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Link
              href={`/cam-on?ref=${leadRef}`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 text-sm font-bold text-white"
            >
              Xem trang Cảm ơn
            </Link>
            <button
              type="button"
              onClick={() => setServerStatus('idle')}
              className="min-h-11 cursor-pointer px-3 text-sm font-bold text-[#0F766E] underline underline-offset-2"
            >
              Gửi biểu mẫu khác
            </button>
          </div>
        </div>
      ) : (
        <div className="grid min-w-0 gap-4">
          {/* Hàng 1: Danh tính liên hệ */}
          <div className="grid min-w-0 grid-cols-1 items-start gap-4 sm:grid-cols-2">
            <label className="form-label" htmlFor="lead-name">
              <span className="truncate">Họ và tên *</span>
              <input
                id="lead-name"
                autoComplete="name"
                className="form-input"
                placeholder="Nguyễn Minh Anh"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'lead-name-error' : undefined}
                {...register('fullName')}
              />
              {errors.fullName && (
                <span id="lead-name-error" role="alert" className="form-error">
                  <AlertCircle size={14} className="mt-0.5 shrink-0" /> {errors.fullName.message}
                </span>
              )}
            </label>

            <label className="form-label" htmlFor="lead-phone">
              <span className="truncate">Điện thoại / Zalo *</span>
              <input
                id="lead-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                className="form-input"
                placeholder="0901234567"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'lead-phone-error' : undefined}
                {...register('phone')}
              />
              {errors.phone && (
                <span id="lead-phone-error" role="alert" className="form-error">
                  <AlertCircle size={14} className="mt-0.5 shrink-0" /> {errors.phone.message}
                </span>
              )}
            </label>
          </div>

          {/* Hàng 2: Nhu cầu dịch vụ (Full-width thoáng, không cắt chữ) */}
          <label className="form-label" htmlFor="lead-need">
            <span>Nhu cầu dịch vụ *</span>
            <SelectWrapper>
              <select
                id="lead-need"
                className="form-input appearance-none pr-9"
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? 'lead-need-error' : undefined}
                {...register('service')}
              >
                <option value="ke-toan-tron-goi">Kế toán thuế trọn gói</option>
                <option value="thanh-lap-chuyen-doi">Thành lập / chuyển đổi doanh nghiệp</option>
                <option value="quyet-toan-hoan-thue">Quyết toán &amp; hoàn thuế</option>
                <option value="hoa-don-dien-tu">Hóa đơn điện tử</option>
                <option value="bhxh-bang-luong">BHXH &amp; bảng lương</option>
                <option value="giai-the-tam-ngung">Tạm ngừng / giải thể</option>
                <option value="khac">Khác</option>
              </select>
            </SelectWrapper>
            {errors.service && (
              <span id="lead-need-error" role="alert" className="form-error">
                <AlertCircle size={14} className="mt-0.5 shrink-0" /> {errors.service.message}
              </span>
            )}
          </label>

          {/* Hàng 3: Doanh nghiệp & Quy mô */}
          <div className="grid min-w-0 grid-cols-1 items-start gap-4 sm:grid-cols-2">
            <label className="form-label" htmlFor="lead-company">
              <span className="truncate">MST / Tên công ty</span>
              <input
                id="lead-company"
                autoComplete="organization"
                className="form-input"
                placeholder="0312... hoặc Công ty ABC"
                {...register('taxCodeOrCompany')}
              />
            </label>

            <label className="form-label" htmlFor="lead-size">
              <span className="truncate">Quy mô chứng từ</span>
              <SelectWrapper>
                <select
                  id="lead-size"
                  className="form-input appearance-none pr-9"
                  {...register('companySize')}
                >
                  <option value="">Chọn quy mô</option>
                  {COMPANY_SIZES.map((sz) => (
                    <option key={sz} value={sz}>
                      {sz}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </label>
          </div>

          {/* Tùy chọn mở rộng (Progressive Disclosure) */}
          <div>
            <button
              type="button"
              aria-expanded={showMore}
              onClick={() => setShowMore((prev) => !prev)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-[#0F766E] hover:underline"
            >
              <SlidersHorizontal size={15} />
              {showMore
                ? 'Ẩn thông tin bổ sung'
                : 'Thêm email, khung giờ gọi lại & ghi chú (tùy chọn)'}
            </button>

            {showMore && (
              <div className="mt-3 grid min-w-0 gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="grid min-w-0 grid-cols-1 items-start gap-4 sm:grid-cols-2">
                  <label className="form-label" htmlFor="lead-entity">
                    <span className="truncate">Loại hình</span>
                    <SelectWrapper>
                      <select
                        id="lead-entity"
                        className="form-input appearance-none pr-9"
                        {...register('entityType')}
                      >
                        <option value="doanh-nghiep">Doanh nghiệp</option>
                        <option value="ho-kinh-doanh">Hộ kinh doanh</option>
                        <option value="ca-nhan">Cá nhân</option>
                      </select>
                    </SelectWrapper>
                  </label>

                  <label className="form-label" htmlFor="lead-window">
                    <span className="truncate">Khung giờ gọi lại</span>
                    <SelectWrapper>
                      <select
                        id="lead-window"
                        className="form-input appearance-none pr-9"
                        {...register('callbackWindow')}
                      >
                        <option value="sang">Buổi sáng (08:00–12:00)</option>
                        <option value="chieu">Buổi chiều (13:30–17:30)</option>
                        <option value="ngoai-gio">Ngoài giờ hành chính</option>
                      </select>
                    </SelectWrapper>
                  </label>
                </div>

                <label className="form-label" htmlFor="lead-email">
                  <span>Email (tùy chọn)</span>
                  <input
                    id="lead-email"
                    type="email"
                    autoComplete="email"
                    className="form-input"
                    placeholder="ten@congty.vn"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'lead-email-error' : undefined}
                    {...register('email')}
                  />
                  {errors.email && (
                    <span id="lead-email-error" role="alert" className="form-error">
                      <AlertCircle size={14} className="mt-0.5 shrink-0" /> {errors.email.message}
                    </span>
                  )}
                </label>

                <label className="form-label" htmlFor="lead-message">
                  <span>Ghi chú thêm (tùy chọn)</span>
                  <textarea
                    id="lead-message"
                    rows={2}
                    className="form-input"
                    placeholder="Câu hỏi hoặc nhu cầu cụ thể"
                    {...register('message')}
                  />
                </label>
              </div>
            )}
          </div>

          <div className="pt-1">
            <div className="flex min-h-11 items-start gap-2.5 text-[13px] leading-5 text-slate-700">
              <input
                id="lead-consent"
                type="checkbox"
                className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#0F766E]"
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? 'lead-consent-error' : undefined}
                {...register('consent')}
              />
              <label htmlFor="lead-consent" className="cursor-pointer">
                Tôi đồng ý cho {site.brand} liên hệ tư vấn và xử lý thông tin theo{' '}
                <Link
                  href="/chinh-sach-bao-mat"
                  className="font-semibold text-[#0F766E] underline underline-offset-2"
                >
                  chính sách bảo mật
                </Link>
                .
              </label>
            </div>
            {errors.consent && (
              <span id="lead-consent-error" role="alert" className="form-error">
                <AlertCircle size={14} className="mt-0.5 shrink-0" /> {errors.consent.message}
              </span>
            )}
          </div>

          {serverStatus === 'error' && (
            <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-[13px] text-[#b42318]">
              <p className="flex items-center gap-1.5 font-semibold">
                <AlertCircle size={14} /> {serverMessage}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a
                  href={`tel:${site.hotline.tel}`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-white px-3.5 text-sm font-bold text-[#0B2545] shadow-sm"
                >
                  <Phone size={14} className="text-[#0F766E]" /> Gọi {site.hotline.display}
                </a>
                <a
                  href={site.zalo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-white px-3.5 text-sm font-bold text-[#0B2545] shadow-sm"
                >
                  <MessageCircle size={14} className="text-[#0F766E]" /> Nhắn Zalo
                </a>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F766E] text-[15px] font-bold text-white transition hover:bg-[#115E59] disabled:cursor-wait disabled:opacity-70"
          >
            {isSubmitting ? 'Đang gửi…' : 'Đăng ký tư vấn'}
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </form>
  )
}
