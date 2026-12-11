'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle, ArrowRight, Check, MessageCircle, Phone } from 'lucide-react'
import Image from 'next/image'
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
      if (detail.summary) setValue('message', detail.summary)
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
      className="relative rounded-[20px] border border-slate-200/90 bg-white p-5 shadow-[0_24px_80px_-42px_rgba(11,37,69,.28)] sm:p-7"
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

      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <span className="mb-2 inline-flex rounded-lg bg-teal-50 px-2.5 py-1 text-[13px] font-bold uppercase tracking-wider text-[#0F766E]">
            Tư vấn ban đầu
          </span>
          <h2 className="text-xl font-extrabold tracking-tight text-[#0B2545]">
            Nhận báo giá phù hợp
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Trao đổi nhu cầu, không mất phí tư vấn ban đầu.
          </p>
        </div>
        <Image
          src="/images/accounting-desk.png"
          alt="Bàn làm việc kế toán với hồ sơ và máy tính"
          width={96}
          height={76}
          sizes="96px"
          className="h-[76px] w-24 shrink-0 rounded-xl object-cover"
          priority
        />
      </div>

      {estimator && (
        <div className="mb-4 rounded-xl border border-teal-200 bg-teal-50/70 px-3 py-2.5 text-[13px] text-[#0B2545]">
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
          <p className="mt-2 inline-block rounded-full bg-amber-200/70 px-2.5 py-0.5 text-[10px] font-bold text-amber-950">
            {serverMessage}
          </p>
          <p className="mt-2 font-bold text-[#0B2545]">Mã tham chiếu dev: #{leadRef}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Link
              href={`/cam-on?ref=${leadRef}`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 text-xs font-bold text-white"
            >
              Xem trang Cảm ơn
            </Link>
            <button
              type="button"
              onClick={() => setServerStatus('idle')}
              className="min-h-11 cursor-pointer px-3 text-xs font-bold text-[#0F766E] underline underline-offset-2"
            >
              Gửi biểu mẫu khác
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-3">
          <div className="grid items-start gap-3 sm:grid-cols-2">
            <label className="form-label" htmlFor="lead-name">
              Họ và tên *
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
              Số điện thoại / Zalo *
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

          <div className="grid items-start gap-3 sm:grid-cols-2">
            <label className="form-label" htmlFor="lead-company">
              MST hoặc tên công ty
              <input
                id="lead-company"
                autoComplete="organization"
                className="form-input"
                placeholder="Mã số thuế / Tên công ty"
                {...register('taxCodeOrCompany')}
              />
            </label>

            <label className="form-label" htmlFor="lead-email">
              Email (tùy chọn)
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
          </div>

          <div className="grid items-start gap-3 sm:grid-cols-2">
            <label className="form-label" htmlFor="lead-need">
              Nhu cầu dịch vụ *
              <select
                id="lead-need"
                className="form-input"
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? 'lead-need-error' : undefined}
                {...register('service')}
              >
                <option value="ke-toan-tron-goi">Kế toán thuế trọn gói</option>
                <option value="thanh-lap-chuyen-doi">Thành lập / chuyển đổi DN</option>
                <option value="quyet-toan-hoan-thue">Quyết toán &amp; hoàn thuế</option>
                <option value="hoa-don-dien-tu">Hóa đơn điện tử</option>
                <option value="bhxh-bang-luong">BHXH &amp; bảng lương</option>
                <option value="giai-the-tam-ngung">Tạm ngừng / giải thể</option>
                <option value="khac">Khác</option>
              </select>
              {errors.service && (
                <span id="lead-need-error" role="alert" className="form-error">
                  <AlertCircle size={14} className="mt-0.5 shrink-0" /> {errors.service.message}
                </span>
              )}
            </label>

            <label className="form-label" htmlFor="lead-size">
              Quy mô chứng từ (tùy chọn)
              <select id="lead-size" className="form-input" {...register('companySize')}>
                <option value="">Chọn quy mô chứng từ</option>
                {COMPANY_SIZES.map((sz) => (
                  <option key={sz} value={sz}>
                    {sz}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid items-start gap-3 sm:grid-cols-2">
            <label className="form-label" htmlFor="lead-entity">
              Loại hình
              <select id="lead-entity" className="form-input" {...register('entityType')}>
                <option value="doanh-nghiep">Doanh nghiệp</option>
                <option value="ho-kinh-doanh">Hộ kinh doanh</option>
                <option value="ca-nhan">Cá nhân</option>
              </select>
            </label>

            <label className="form-label" htmlFor="lead-window">
              Khung giờ gọi lại
              <select id="lead-window" className="form-input" {...register('callbackWindow')}>
                <option value="sang">Buổi sáng (08:00–12:00)</option>
                <option value="chieu">Buổi chiều (13:30–17:30)</option>
                <option value="ngoai-gio">Ngoài giờ hành chính</option>
              </select>
            </label>
          </div>

          <label className="form-label" htmlFor="lead-message">
            Ghi chú thêm (tùy chọn)
            <textarea
              id="lead-message"
              rows={2}
              className="form-input min-h-[72px] py-2.5"
              placeholder="Câu hỏi hoặc nhu cầu cụ thể"
              {...register('message')}
            />
          </label>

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
            <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-[#b42318]">
              <p className="flex items-center gap-1.5 font-semibold">
                <AlertCircle size={14} /> {serverMessage}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a
                  href={`tel:${site.hotline.tel}`}
                  className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-white px-2.5 font-bold text-[#0B2545] shadow-sm"
                >
                  <Phone size={13} className="text-[#0F766E]" /> Gọi {site.hotline.display}
                </a>
                <a
                  href={site.zalo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-white px-2.5 font-bold text-[#0B2545] shadow-sm"
                >
                  <MessageCircle size={13} className="text-[#0F766E]" /> Nhắn Zalo
                </a>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F766E] text-sm font-bold text-white transition hover:bg-[#115E59] disabled:cursor-wait disabled:opacity-70"
          >
            {isSubmitting ? 'Đang gửi…' : 'Đăng ký tư vấn'}
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </form>
  )
}
