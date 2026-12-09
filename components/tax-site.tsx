"use client"

import Image from "next/image"
import { useEffect, useMemo, useState } from "react"
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  Calculator,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Download,
  FileText,
  Landmark,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
} from "lucide-react"
import { submitLead, type LeadFieldErrors } from "@/app/actions/leads"
import { siteConfig } from "@/lib/site-config"

const money = (value: number) =>
  new Intl.NumberFormat("vi-VN").format(Math.round(value)) + "đ"
const consultationHref = "#bao-gia"
const phonePattern = /^[0-9+().\s-]{9,16}$/

function Brand() {
  return (
    <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="An Tín Tax - Trang chủ">
      <span className="grid size-11 place-items-center rounded-2xl bg-[#0B2545] text-white">
        <Landmark size={22} />
      </span>
      <span className="leading-tight">
        <strong className="block text-[18px] font-extrabold tracking-tight text-[#0B2545]">
          an tín<span className="text-[#0F766E]">.</span>
        </strong>
        <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[.1em] text-slate-600">
          Tax &amp; Accounting
        </span>
      </span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const links = [
    ["Dịch vụ", "#services"],
    ["Bảng giá", "#pricing"],
    ["Công cụ tính thuế", "#tools"],
    ["Tra cứu hồ sơ", "#portal"],
    ["Quy trình & Lịch thuế", "#guide"],
    ["Liên hệ", "#contact"],
  ] as const

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <header
      id="top"
      data-scrolled={scrolled}
      className="site-header sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl"
    >
      <div className="hidden border-b border-slate-100 bg-[#f8fafc] md:block">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 text-sm font-medium text-slate-600">
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex min-h-11 items-center gap-2 hover:text-[#0F766E]"
            >
              <Phone size={14} className="text-[#0F766E]" />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 hover:text-[#0F766E]"
            >
              <MessageCircle size={14} className="text-[#0F766E]" />
              Zalo tư vấn
            </a>
          </div>
          <span className="flex items-center gap-2 text-[#0B2545]">
            <BadgeCheck size={15} className="text-[#0F766E]" />
            {siteConfig.licenseNumber} · Đồng hành cùng doanh nghiệp Việt
          </span>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-5 py-3 md:px-6">
        <Brand />
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-4 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-semibold text-slate-700 transition hover:text-[#0F766E]"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={consultationHref}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0F766E] px-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#115E59] sm:px-4"
          >
            Báo giá <ArrowRight size={15} />
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Điều hướng di động"
          className="grid gap-1 border-t border-slate-100 bg-white p-4 lg:hidden"
        >
          {links.map(([label, href]) => (
            <a
              key={label}
              onClick={() => setOpen(false)}
              href={href}
              className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              {label}
            </a>
          ))}
          <a
            onClick={() => setOpen(false)}
            href={consultationHref}
            className="mt-1 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 text-sm font-bold text-white hover:bg-[#115E59]"
          >
            Báo giá <ArrowRight size={15} />
          </a>
        </nav>
      )}
    </header>
  )
}

type LeadStatus = "idle" | "loading" | "success" | "error"

function validateLeadField(field: keyof LeadFieldErrors, rawValue: string): string | undefined {
  const value = rawValue.trim()
  if (field === "name") {
    return value ? undefined : "Vui lòng nhập họ và tên."
  }
  if (field === "phone") {
    if (!value) return "Vui lòng nhập số điện thoại hoặc Zalo."
    const digitsOnly = value.replace(/\D/g, "")
    if (!phonePattern.test(value) || digitsOnly.length < 9 || digitsOnly.length > 12) {
      return "Số điện thoại chưa đúng định dạng (9–12 chữ số)."
    }
    return undefined
  }
  if (field === "need") {
    return value ? undefined : "Vui lòng chọn nhu cầu dịch vụ."
  }
  return undefined
}

function LeadForm() {
  const [status, setStatus] = useState<LeadStatus>("idle")
  const [errors, setErrors] = useState<LeadFieldErrors>({})
  const [serverMessage, setServerMessage] = useState("")

  function handleBlur(field: keyof LeadFieldErrors, value: string) {
    const fieldError = validateLeadField(field, value)
    setErrors((prev) => ({ ...prev, [field]: fieldError }))
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const nextErrors: LeadFieldErrors = {}

    const nameErr = validateLeadField("name", String(data.get("name") ?? ""))
    const phoneErr = validateLeadField("phone", String(data.get("phone") ?? ""))
    const needErr = validateLeadField("need", String(data.get("need") ?? ""))
    if (nameErr) nextErrors.name = nameErr
    if (phoneErr) nextErrors.phone = phoneErr
    if (needErr) nextErrors.need = needErr

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle")
      return
    }

    setStatus("loading")
    setServerMessage("")
    try {
      const result = await submitLead(data)
      if (!result.ok) {
        if (result.errors) setErrors(result.errors)
        setServerMessage(result.message)
        setStatus("error")
        return
      }
      setServerMessage(result.message)
      setStatus("success")
      form.reset()
    } catch {
      setServerMessage("Chưa thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc gọi hotline.")
      setStatus("error")
    }
  }

  return (
    <form
      id="bao-gia"
      method="post"
      noValidate
      onSubmit={onSubmit}
      className="relative rounded-[26px] border border-slate-200/80 bg-white p-5 shadow-[0_24px_80px_-42px_rgba(11,37,69,.28)] sm:p-7"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <span className="mb-2 inline-flex rounded-lg bg-teal-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0F766E]">
            Tư vấn ban đầu
          </span>
          <h2 className="text-xl font-extrabold tracking-tight text-[#0B2545]">Nhận báo giá phù hợp</h2>
          <p className="mt-1 text-xs text-slate-600">Trao đổi nhu cầu, không mất phí tư vấn ban đầu.</p>
        </div>
        <Image
          src="/images/accounting-desk.png"
          alt="Bàn làm việc kế toán với hồ sơ và máy tính"
          width={96}
          height={76}
          className="h-[76px] w-24 shrink-0 rounded-xl object-cover"
          priority
        />
      </div>

      {status === "success" ? (
        <div role="status" className="rounded-2xl bg-teal-50 p-5 text-center">
          <span className="mx-auto grid size-11 place-items-center rounded-full bg-white text-[#0F766E]">
            <Check size={22} />
          </span>
          <p className="mt-3 font-bold text-[#0B2545]">Đã ghi nhận yêu cầu tư vấn</p>
          <p className="mt-1 text-xs leading-5 text-slate-700">{serverMessage}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-teal-200 bg-white px-3 text-xs font-bold text-[#0F766E]"
            >
              <Phone size={14} /> Gọi {siteConfig.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => {
                setStatus("idle")
                setServerMessage("")
              }}
              className="min-h-11 px-3 text-xs font-bold text-[#0F766E] underline underline-offset-2"
            >
              Gửi biểu mẫu khác
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-3.5">
          <label className="form-label" htmlFor="lead-name">
            Họ và tên
            <input
              id="lead-name"
              name="name"
              required
              autoComplete="name"
              className="form-input"
              placeholder="Nguyễn Minh Anh"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "lead-name-error" : undefined}
              onBlur={(e) => handleBlur("name", e.target.value)}
              onChange={() =>
                errors.name && setErrors((current) => ({ ...current, name: undefined }))
              }
            />
            {errors.name && (
              <span id="lead-name-error" role="alert" className="form-error">
                {errors.name}
              </span>
            )}
          </label>

          <label className="form-label" htmlFor="lead-phone">
            Số điện thoại / Zalo
            <input
              id="lead-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              className="form-input"
              placeholder="090 123 4567"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "lead-phone-error" : undefined}
              onBlur={(e) => handleBlur("phone", e.target.value)}
              onChange={() =>
                errors.phone && setErrors((current) => ({ ...current, phone: undefined }))
              }
            />
            {errors.phone && (
              <span id="lead-phone-error" role="alert" className="form-error">
                {errors.phone}
              </span>
            )}
          </label>

          <label className="form-label" htmlFor="lead-company">
            Mã số thuế hoặc tên công ty
            <input
              id="lead-company"
              name="company"
              className="form-input"
              placeholder="Mã số thuế / Tên công ty"
            />
          </label>

          <label className="form-label" htmlFor="lead-need">
            Nhu cầu dịch vụ
            <select
              id="lead-need"
              name="need"
              required
              defaultValue=""
              className="form-input"
              aria-invalid={Boolean(errors.need)}
              aria-describedby={errors.need ? "lead-need-error" : undefined}
              onBlur={(e) => handleBlur("need", e.target.value)}
              onChange={() =>
                errors.need && setErrors((current) => ({ ...current, need: undefined }))
              }
            >
              <option value="" disabled>
                Chọn dịch vụ bạn quan tâm
              </option>
              <option value="Kế toán thuế trọn gói">Kế toán thuế trọn gói</option>
              <option value="Thành lập / chuyển đổi doanh nghiệp">
                Thành lập / chuyển đổi doanh nghiệp
              </option>
              <option value="Quyết toán & hoàn thuế">Quyết toán &amp; hoàn thuế</option>
              <option value="Khác">Khác</option>
            </select>
            {errors.need && (
              <span id="lead-need-error" role="alert" className="form-error">
                {errors.need}
              </span>
            )}
          </label>

          {status === "error" && (
            <p role="alert" className="form-error">
              {serverMessage || "Chưa thể xử lý biểu mẫu. Vui lòng thử lại sau."}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-1 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0F766E] text-sm font-bold text-white transition hover:bg-[#115E59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] disabled:cursor-wait disabled:opacity-70"
          >
            {status === "loading" ? "Đang gửi…" : "Đăng ký tư vấn"}
            <ArrowRight size={16} />
          </button>

          <p className="text-center text-[11px] text-slate-600">
            Gửi biểu mẫu đồng nghĩa bạn đã đọc{" "}
            <a
              href="#chinh-sach-bao-mat"
              className="inline-flex min-h-11 items-center font-semibold text-[#0F766E] underline underline-offset-2"
            >
              chính sách bảo mật
            </a>
            .
          </p>
        </div>
      )}
    </form>
  )
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#f6f9fc]" id="hero">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 -top-24 size-[440px] rounded-full bg-teal-100/60 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1240px] items-start gap-8 px-5 py-9 md:px-6 md:py-14 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:gap-14 lg:py-16">
        <div className="lg:pt-5">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/85 px-3 py-2 text-[11px] font-bold text-[#0F766E]">
            <span className="size-1.5 rounded-full bg-[#0F766E]" />
            KẾ TOÁN THUẾ CHO DOANH NGHIỆP VIỆT
          </div>
          <h1 className="max-w-[660px] text-[36px] font-extrabold leading-[1.12] tracking-[-.045em] text-[#0B2545] sm:text-5xl lg:text-[58px]">
            Kế toán thuế trọn gói, <span className="text-[#0F766E]">vững tâm</span> phát triển doanh nghiệp.
          </h1>
          <p className="mt-4 max-w-[570px] text-[15px] leading-7 text-slate-700">
            Giải pháp kế toán thuế minh bạch cho doanh nghiệp và hộ kinh doanh — đúng hạn, đúng quy định, tối ưu vận hành.
          </p>
          <div className="mt-5 grid gap-2.5 text-[13px] font-semibold text-[#173752] sm:grid-cols-2">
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
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200 pt-4 text-xs font-semibold text-slate-700">
            <span className="flex items-center gap-2">
              <Check size={14} className="text-[#0F766E]" /> Hạch toán định kỳ
            </span>
            <span className="flex items-center gap-2">
              <Check size={14} className="text-[#0F766E]" /> Báo cáo minh bạch
            </span>
            <span className="flex items-center gap-2">
              <Check size={14} className="text-[#0F766E]" /> Chuyên viên đồng hành
            </span>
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
          <LeadForm />
        </div>
      </div>
    </section>
  )
}

const testimonials = [
  {
    initials: "HM",
    name: "Trần Hoàng Minh",
    role: "Giám đốc · Công ty TNHH Thương mại Minh Phát",
    quote:
      "Trước đây mỗi kỳ quyết toán chúng tôi đều bị động chứng từ. Từ khi bàn giao cho An Tín, lịch nhắc tờ khai và đối chiếu hóa đơn đầu vào rất rõ ràng.",
  },
  {
    initials: "LT",
    name: "Lê Thu Trang",
    role: "Chủ hộ kinh doanh · Chuỗi bán lẻ F&B Quận 3",
    quote:
      "Chuyển đổi từ hộ kinh doanh lên doanh nghiệp được hướng dẫn từng bước, giải thích dễ hiểu và báo giá đúng theo phạm vi thực tế.",
  },
  {
    initials: "NQ",
    name: "Nguyễn Quốc Bảo",
    role: "Co-founder · Công ty Phần mềm B2B",
    quote:
      "Bảng kê chi phí lương, BHXH và hóa đơn điện tử được tổng hợp hàng tháng đúng hạn, giúp ban điều hành nắm dòng tiền nhanh hơn.",
  },
] as const

function ProofSection() {
  return (
    <section id="proof" className="border-y border-slate-200/80 bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1240px] px-5 md:px-6">
        <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-[#f8fafc] p-6 md:grid-cols-[1.15fr_.85fr] md:p-8">
          <div>
            <span className="eyebrow">NĂNG LỰC &amp; KHÁCH HÀNG ĐỒNG HÀNH</span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B2545] md:text-3xl">
              Chuẩn mực đại lý thuế, minh bạch từng hồ sơ
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {siteConfig.legalName} hoạt động với {siteConfig.licenseNumber} (MST {siteConfig.taxId}). Mọi nghiệp vụ đều có hợp đồng phạm vi công việc và quy trình kiểm soát chứng từ nhiều lớp.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                  <Building2 size={15} /> Case study điển hình
                </span>
                <p className="mt-1.5 text-xs font-bold text-[#0B2545]">
                  Rà soát &amp; chuẩn hóa sổ sách 2 năm cho DN thương mại (120 hóa đơn/tháng)
                </p>
                <p className="mt-1 text-[11px] leading-5 text-slate-600">
                  Hoàn thiện đối chiếu công nợ, phân loại hóa đơn rủi ro và nộp bổ sung tờ khai trước kỳ kiểm tra.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                  <BadgeCheck size={15} /> Cam kết hành nghề
                </span>
                <p className="mt-1.5 text-xs font-bold text-[#0B2545]">
                  Bảo mật dữ liệu &amp; đại diện giải trình theo ủy quyền
                </p>
                <p className="mt-1 text-[11px] leading-5 text-slate-600">
                  Không tự ý hạch toán chứng từ thiếu căn cứ; thông báo sớm mọi khoản phát sinh ngoài gói.
                </p>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <Image
              src="/images/accounting-desk.png"
              alt="Đội ngũ chuyên viên kế toán An Tín Tax rà soát chứng từ và sổ sách doanh nghiệp"
              width={560}
              height={375}
              className="h-56 w-full object-cover md:h-64"
            />
            <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs">
              <span className="font-bold text-[#0B2545]">Văn phòng tư vấn trực tiếp</span>
              <span className="text-slate-600">{siteConfig.openingHoursDisplay}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-2xl border border-slate-200 bg-white p-5">
              <Quote size={18} className="text-[#0F766E]" />
              <p className="mt-3 text-xs leading-6 text-slate-700">&ldquo;{item.quote}&rdquo;</p>
              <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#0B2545] text-xs font-bold text-white">
                  {item.initials}
                </span>
                <div>
                  <strong className="block text-xs text-[#0B2545]">{item.name}</strong>
                  <span className="text-[11px] text-slate-600">{item.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const serviceGroups = [
  {
    tab: "Khởi sự & chuyển đổi",
    items: [
      {
        icon: Landmark,
        title: "Thành lập doanh nghiệp",
        desc: "Tư vấn loại hình, hồ sơ pháp lý và thủ tục đăng ký kinh doanh.",
        price: "Từ 1.500.000đ",
      },
      {
        icon: ArrowUpRight,
        title: "Chuyển đổi hộ kinh doanh",
        desc: "Lộ trình chuyển đổi lên doanh nghiệp, hướng dẫn chứng từ cần thiết.",
        price: "Từ 2.000.000đ",
      },
      {
        icon: FileText,
        title: "Thay đổi giấy phép",
        desc: "Điều chỉnh thông tin đăng ký, ngành nghề và nội dung doanh nghiệp.",
        price: "Từ 800.000đ",
      },
    ],
  },
  {
    tab: "Kế toán & thuế định kỳ",
    items: [
      {
        icon: Calculator,
        title: "Kế toán thuế trọn gói",
        desc: "Hạch toán, kê khai thuế định kỳ và cập nhật tình hình kinh doanh.",
        price: "Từ 500.000đ/tháng",
      },
      {
        icon: Users,
        title: "BHXH & bảng lương",
        desc: "Thực hiện nghiệp vụ lao động, bảo hiểm và tính lương hàng tháng.",
        price: "Theo quy mô nhân sự",
      },
      {
        icon: ReceiptText,
        title: "Hóa đơn điện tử",
        desc: "Tư vấn quy trình, kiểm tra hóa đơn đầu vào và đầu ra.",
        price: "Từ 300.000đ/tháng",
      },
    ],
  },
  {
    tab: "Quyết toán & hoàn thuế",
    items: [
      {
        icon: BookOpenCheck,
        title: "Báo cáo tài chính năm",
        desc: "Lập báo cáo tài chính và hồ sơ quyết toán cuối năm.",
        price: "Từ 3.000.000đ",
      },
      {
        icon: ClipboardCheck,
        title: "Rà soát sổ sách",
        desc: "Kiểm tra, đối chiếu và hoàn thiện sổ sách kế toán các kỳ.",
        price: "Báo giá theo hồ sơ",
      },
      {
        icon: Banknote,
        title: "Hồ sơ hoàn thuế",
        desc: "Đánh giá điều kiện và hỗ trợ chuẩn bị hồ sơ hoàn thuế.",
        price: "Báo giá theo hồ sơ",
      },
    ],
  },
]

function ServiceTabs() {
  const [active, setActive] = useState(0)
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
          {serviceGroups.map((group, index) => (
            <button
              key={group.tab}
              type="button"
              id={`service-tab-${index}`}
              role="tab"
              aria-selected={active === index}
              aria-controls="service-panel"
              onClick={() => setActive(index)}
              className={`min-h-11 shrink-0 whitespace-nowrap rounded-xl px-4 text-sm font-bold transition ${
                active === index
                  ? "bg-[#0B2545] text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {group.tab}
            </button>
          ))}
        </div>
      </div>
      <div id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${active}`} className="mt-4 grid gap-4 md:grid-cols-3">
        {serviceGroups[active].items.map((item) => (
          <article key={item.title} className="service-card">
            <span className="icon-tile">
              <item.icon size={20} />
            </span>
            <h3 className="mt-5 text-base font-bold text-[#0B2545]">{item.title}</h3>
            <p className="mt-2 min-h-12 text-[13px] leading-6 text-slate-600">{item.desc}</p>
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
              <strong className="text-xs text-[#0F766E]">{item.price}</strong>
              <a
                href={consultationHref}
                aria-label={`Nhận tư vấn: ${item.title}`}
                className="grid size-11 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-teal-300 hover:text-[#0F766E]"
              >
                <ArrowRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function FeeCalculator() {
  const [sector, setSector] = useState("Thương mại")
  const [invoices, setInvoices] = useState(35)
  const price = useMemo(() => {
    const base =
      sector === "Hộ kinh doanh"
        ? 450000
        : sector === "Dịch vụ"
          ? 850000
          : sector === "Xây dựng & Sản xuất"
            ? 1600000
            : 1000000
    return Math.round((base + Math.max(0, invoices - 20) * 18000) / 50000) * 50000
  }, [sector, invoices])

  return (
    <div className="tool-card">
      <div className="tool-title">
        <span className="icon-tile">
          <Calculator size={20} />
        </span>
        <div>
          <h3>Ước tính phí kế toán</h3>
          <p>Tùy chỉnh theo quy mô chứng từ</p>
        </div>
      </div>
      <label htmlFor="sector" className="mt-7 block text-xs font-bold text-slate-700">
        Lĩnh vực hoạt động
      </label>
      <select
        id="sector"
        className="form-input mt-2"
        value={sector}
        onChange={(e) => setSector(e.target.value)}
      >
        <option>Thương mại</option>
        <option>Dịch vụ</option>
        <option>Xây dựng &amp; Sản xuất</option>
        <option>Hộ kinh doanh</option>
      </select>
      <div className="mt-6 flex items-center justify-between">
        <label htmlFor="invoice-range" className="text-xs font-bold text-slate-700">
          Hóa đơn phát sinh / tháng
        </label>
        <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-extrabold tabular-nums text-[#0F766E]">
          {invoices}
          {invoices === 200 ? "+" : ""} hóa đơn
        </span>
      </div>
      <input
        id="invoice-range"
        type="range"
        min="0"
        max="200"
        value={invoices}
        onChange={(e) => setInvoices(Number(e.target.value))}
        className="mt-4 w-full accent-[#0F766E]"
      />
      <div className="flex justify-between text-[10px] text-slate-500">
        <span>0</span>
        <span>100</span>
        <span>200+</span>
      </div>
      <div className="mt-6 rounded-2xl bg-[#f2faf9] p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">Gói tham khảo</span>
          <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-[#0F766E]">
            Ước tính
          </span>
        </div>
        <p className="mt-3 text-[28px] font-extrabold tracking-tight text-[#0B2545] tabular-nums">
          {money(price)}
          <span className="text-sm font-semibold text-slate-500"> / tháng</span>
        </p>
        <p className="mt-1 text-[11px] font-semibold text-[#0F766E]">
          Mức phí sẽ được xác nhận theo hồ sơ thực tế.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2 text-[11px] text-slate-700">
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-[#0F766E]" /> Kê khai thuế định kỳ
          </span>
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-[#0F766E]" /> Hạch toán chứng từ
          </span>
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-[#0F766E]" /> Báo cáo tài chính năm
          </span>
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-[#0F766E]" /> Tư vấn chuyên viên
          </span>
        </div>
      </div>
      <p className="mt-3 text-[10px] leading-5 text-slate-600">
        Đây là ước tính theo số chứng từ, không phải giá niêm yết; phí chính thức tùy hồ sơ và hợp đồng.
      </p>
    </div>
  )
}

function CurrencyInput({
  id,
  label,
  value,
  onChange,
  className = "",
}: {
  id: string
  label: string
  value: number
  onChange: (value: number) => void
  className?: string
}) {
  return (
    <label className={`form-label ${className}`} htmlFor={id}>
      {label}
      <div className="relative">
        <input
          id={id}
          className="form-input pr-14 tabular-nums"
          inputMode="numeric"
          placeholder="0"
          value={value ? new Intl.NumberFormat("vi-VN").format(value) : ""}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "")
            onChange(digits ? Number(digits) : 0)
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600"
        >
          VNĐ
        </span>
      </div>
    </label>
  )
}

function TaxCalculator() {
  const [gross, setGross] = useState(30000000)
  const [dependents, setDependents] = useState("1")
  const [ins, setIns] = useState(3150000)
  const dep = Math.max(0, Number(dependents) || 0)
  const taxable = Math.max(0, gross - ins - 11000000 - dep * 4400000)
  const tax =
    taxable <= 5000000
      ? taxable * 0.05
      : taxable <= 10000000
        ? 250000 + (taxable - 5000000) * 0.1
        : taxable <= 18000000
          ? 750000 + (taxable - 10000000) * 0.15
          : taxable <= 32000000
            ? 1950000 + (taxable - 18000000) * 0.2
            : taxable <= 52000000
              ? 4750000 + (taxable - 32000000) * 0.25
              : taxable <= 80000000
                ? 9750000 + (taxable - 52000000) * 0.3
                : 18150000 + (taxable - 80000000) * 0.35

  return (
    <div className="tool-card">
      <div className="tool-title">
        <span className="icon-tile">
          <Wallet size={20} />
        </span>
        <div>
          <h3>Tính nhanh thuế TNCN</h3>
          <p>Ước tính theo biểu thuế lũy tiến (đơn vị: VNĐ)</p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <CurrencyInput
          id="tax-income"
          label="Tổng thu nhập tháng (VNĐ)"
          value={gross}
          onChange={setGross}
        />
        <label className="form-label" htmlFor="tax-dependents">
          Người phụ thuộc
          <input
            id="tax-dependents"
            className="form-input tabular-nums"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="0"
            value={dependents}
            onKeyDown={(e) => {
              if (["-", "+", ".", ",", "e", "E"].includes(e.key)) {
                e.preventDefault()
              }
            }}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "")
              if (!digits) {
                setDependents("")
                return
              }
              setDependents(String(Math.min(20, Number(digits))))
            }}
          />
        </label>
        <CurrencyInput
          id="tax-insurance"
          label="Bảo hiểm bắt buộc đóng (VNĐ)"
          value={ins}
          onChange={setIns}
          className="sm:col-span-2"
        />
      </div>
      <div className="mt-6 rounded-2xl bg-[#f2faf9] p-5">
        <div className="flex items-center justify-between border-b border-teal-100 pb-3 text-xs">
          <span className="text-slate-700">Thu nhập tính thuế (ước tính)</span>
          <strong className="tabular-nums text-[#0B2545]">{money(taxable)}</strong>
        </div>
        <div className="flex items-center justify-between pt-4">
          <span className="text-xs font-semibold text-slate-700">Thuế TNCN tạm tính</span>
          <strong className="text-xl tabular-nums text-[#0F766E]">{money(tax)}</strong>
        </div>
        <p className="mt-3 text-[10px] leading-5 text-slate-600">
          Minh họa theo mức giảm trừ 11 triệu đồng/người nộp thuế và 4,4 triệu đồng/người phụ thuộc. Hãy xác minh quy định đang có hiệu lực tại kỳ tính thuế.
        </p>
      </div>
    </div>
  )
}

function CitVatCalculator() {
  const [mode, setMode] = useState<"cit" | "vat">("cit")
  const [rev, setRev] = useState(500000000)
  const [exp, setExp] = useState(380000000)
  const [vatMethod, setVatMethod] = useState<"deduction" | "direct">("deduction")
  const [inputVat, setInputVat] = useState(22000000)
  const [vatRate, setVatRate] = useState("0.1")
  const [directRate, setDirectRate] = useState("0.01")

  const citProfit = Math.max(0, rev - exp)
  const citTax = citProfit * 0.2

  const outputVat = rev * Number(vatRate)
  const vatPayable =
    vatMethod === "deduction" ? Math.max(0, outputVat - inputVat) : rev * Number(directRate)

  return (
    <div className="tool-card lg:col-span-2">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="tool-title">
          <span className="icon-tile">
            <BriefcaseBusiness size={20} />
          </span>
          <div>
            <h3>Ước tính thuế TNDN &amp; GTGT</h3>
            <p>Tham khảo nhanh trước kỳ kê khai tháng/quý</p>
          </div>
        </div>
        <div role="tablist" aria-label="Chọn loại thuế tạm tính" className="inline-flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "cit"}
            onClick={() => setMode("cit")}
            className={`min-h-11 rounded-lg px-4 text-xs font-bold transition ${
              mode === "cit" ? "bg-[#0B2545] text-white" : "text-slate-700"
            }`}
          >
            Thuế TNDN (20%)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "vat"}
            onClick={() => setMode("vat")}
            className={`min-h-11 rounded-lg px-4 text-xs font-bold transition ${
              mode === "vat" ? "bg-[#0B2545] text-white" : "text-slate-700"
            }`}
          >
            Thuế GTGT
          </button>
        </div>
      </div>

      {mode === "cit" ? (
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            <CurrencyInput
              id="cit-revenue"
              label="Doanh thu kỳ tính thuế (VNĐ)"
              value={rev}
              onChange={setRev}
            />
            <CurrencyInput
              id="cit-expense"
              label="Chi phí được trừ ước tính (VNĐ)"
              value={exp}
              onChange={setExp}
            />
          </div>
          <div className="rounded-2xl bg-[#f2faf9] p-5">
            <div className="flex items-center justify-between border-b border-teal-100 pb-3 text-xs">
              <span className="text-slate-700">Thu nhập chịu thuế tạm tính</span>
              <strong className="tabular-nums text-[#0B2545]">{money(citProfit)}</strong>
            </div>
            <div className="flex items-center justify-between pt-3">
              <span className="text-xs font-semibold text-slate-700">Thuế TNDN tạm tính (20%)</span>
              <strong className="text-xl tabular-nums text-[#0F766E]">{money(citTax)}</strong>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="form-label" htmlFor="vat-method">
              Phương pháp tính thuế GTGT
              <select
                id="vat-method"
                className="form-input"
                value={vatMethod}
                onChange={(e) => setVatMethod(e.target.value as "deduction" | "direct")}
              >
                <option value="deduction">Khấu trừ (đầu ra − đầu vào)</option>
                <option value="direct">Trực tiếp trên doanh thu</option>
              </select>
            </label>
            <CurrencyInput
              id="vat-revenue"
              label="Doanh thu chưa VAT / kỳ (VNĐ)"
              value={rev}
              onChange={setRev}
            />
            {vatMethod === "deduction" ? (
              <>
                <label className="form-label" htmlFor="vat-rate">
                  Thuế suất đầu ra
                  <select
                    id="vat-rate"
                    className="form-input"
                    value={vatRate}
                    onChange={(e) => setVatRate(e.target.value)}
                  >
                    <option value="0.1">10%</option>
                    <option value="0.08">8% (giảm thuế theo NQ)</option>
                    <option value="0.05">5%</option>
                  </select>
                </label>
                <CurrencyInput
                  id="vat-input"
                  label="Thuế GTGT đầu vào được khấu trừ (VNĐ)"
                  value={inputVat}
                  onChange={setInputVat}
                />
              </>
            ) : (
              <label className="form-label sm:col-span-2" htmlFor="vat-direct-rate">
                Tỷ lệ % GTGT theo nhóm ngành
                <select
                  id="vat-direct-rate"
                  className="form-input"
                  value={directRate}
                  onChange={(e) => setDirectRate(e.target.value)}
                >
                  <option value="0.01">1% — Phân phối, cung cấp hàng hóa</option>
                  <option value="0.05">5% — Dịch vụ, xây dựng không bao thầu NVL</option>
                  <option value="0.03">3% — Sản xuất, vận tải, xây dựng có NVL</option>
                  <option value="0.02">2% — Hoạt động kinh doanh khác</option>
                </select>
              </label>
            )}
          </div>
          <div className="rounded-2xl bg-[#f2faf9] p-5">
            <div className="flex items-center justify-between border-b border-teal-100 pb-3 text-xs">
              <span className="text-slate-700">
                {vatMethod === "deduction" ? "Thuế GTGT đầu ra ước tính" : "Phương pháp trực tiếp"}
              </span>
              <strong className="tabular-nums text-[#0B2545]">
                {vatMethod === "deduction" ? money(outputVat) : `${Number(directRate) * 100}% doanh thu`}
              </strong>
            </div>
            <div className="flex items-center justify-between pt-3">
              <span className="text-xs font-semibold text-slate-700">Thuế GTGT phải nộp tạm tính</span>
              <strong className="text-xl tabular-nums text-[#0F766E]">{money(vatPayable)}</strong>
            </div>
          </div>
        </div>
      )}

      <p className="mt-3 text-[10px] leading-5 text-slate-600">
        Số liệu chỉ mang tính ước tính tham khảo theo mức thuế suất phổ thông, không thay thế tư vấn hồ sơ thuế thực tế hoặc ưu đãi thuế theo ngành nghề/địa bàn.
      </p>
    </div>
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
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
              Ước tính nhanh chi phí kế toán, thuế TNCN, TNDN và GTGT — rõ ràng trước khi bạn quyết định.
            </p>
          </div>
          <span className="hidden rounded-2xl bg-white p-4 text-[#0F766E] shadow-sm sm:block">
            <Sparkles size={23} />
          </span>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <FeeCalculator />
          <TaxCalculator />
          <CitVatCalculator />
        </div>
      </div>
    </section>
  )
}

function ClientPortalLookup() {
  const [mst, setMst] = useState("")
  const [searched, setSearched] = useState(false)
  const [error, setError] = useState("")

  function lookup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!mst.trim()) {
      setError("Vui lòng nhập mã số thuế để tra cứu.")
      setSearched(false)
      return
    }
    setError("")
    setSearched(true)
  }

  return (
    <section id="portal" className="section-wrap">
      <div className="portal-card">
        <div className="portal-copy">
          <span className="eyebrow text-[#5EEAD4]">XEM TRƯỚC CỔNG KHÁCH HÀNG</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white">
            Hồ sơ của bạn,
            <br />
            <span className="text-teal-300">luôn trong tầm tay.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
            Xem trước giao diện tra cứu tình trạng hồ sơ thuế theo mã số thuế.
          </p>
          <div className="mt-8 flex items-center gap-2 text-xs text-slate-300">
            <LockKeyhole size={15} className="text-teal-300" /> Dữ liệu tra cứu thực tế chưa được kết nối
          </div>
        </div>
        <div className="portal-panel">
          <form onSubmit={lookup} noValidate>
            <label htmlFor="mst" className="text-xs font-bold text-[#0B2545]">
              Mã số thuế doanh nghiệp
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="mst"
                name="mst"
                required
                className="form-input min-w-0 flex-1"
                placeholder="Nhập mã số thuế"
                value={mst}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "mst-error" : undefined}
                onChange={(e) => {
                  setMst(e.target.value)
                  setError("")
                  setSearched(false)
                }}
              />
              <button
                type="submit"
                className="min-h-11 rounded-xl bg-[#0F766E] px-4 text-xs font-bold text-white hover:bg-[#115E59]"
              >
                Tra cứu
              </button>
            </div>
            {error && (
              <p id="mst-error" role="alert" className="form-error mt-2">
                {error}
              </p>
            )}
          </form>
          <button
            type="button"
            onClick={() => {
              setMst("0312345678")
              setError("")
              setSearched(true)
            }}
            className="mt-2 min-h-11 text-left text-[11px] font-semibold text-[#0F766E] underline underline-offset-2"
          >
            Điền thử MST mẫu 0312345678
          </button>
          {searched && (
            <div className="mt-3 border-t border-slate-100 pt-4" role="status">
              <div className="mb-3 flex items-center justify-between">
                <strong className="text-xs text-[#0B2545]">Hồ sơ kỳ gần nhất</strong>
                <span className="rounded-full bg-teal-50 px-2 py-1 text-[9px] font-bold text-[#0F766E]">
                  MST {mst}
                </span>
              </div>
              <div className="grid gap-2">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3">
                  <span className="text-[11px] font-semibold text-slate-700">
                    Tờ khai thuế GTGT · Quý IV
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-[#0F766E]">
                    <Check size={12} /> Đã nộp
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3">
                  <span className="text-[11px] font-semibold text-slate-700">
                    Báo cáo hóa đơn · Quý IV
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-amber-800">
                    <Clock3 size={12} /> Đang đối chiếu
                  </span>
                </div>
              </div>
              <a
                href="#"
                download="bien-nhan-minh-hoa.txt"
                onClick={(event) => {
                  event.preventDefault()
                  const file = new Blob(["BIÊN NHẬN MINH HỌA — không phải chứng từ cơ quan thuế."], {
                    type: "text/plain;charset=utf-8",
                  })
                  const url = URL.createObjectURL(file)
                  const link = document.createElement("a")
                  link.href = url
                  link.download = "bien-nhan-minh-hoa.txt"
                  link.click()
                  URL.revokeObjectURL(url)
                }}
                className="mt-2 inline-flex min-h-11 items-center gap-1 text-[11px] font-bold text-[#0F766E]"
              >
                Tải biên nhận mẫu <ArrowDownRight size={13} />
              </a>
              <p className="text-[10px] leading-5 text-slate-600">
                Đây là dữ liệu minh họa, không truy vấn hồ sơ thuế thực tế.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

const plans = [
  {
    name: "Khởi nghiệp",
    audience: "Dành cho doanh nghiệp mới & hộ kinh doanh",
    price: 500000,
    features: [
      "Kê khai thuế định kỳ",
      "Hạch toán tối đa 20 hóa đơn",
      "Tư vấn nghiệp vụ cơ bản",
      "Báo cáo tình hình tháng/quý",
    ],
  },
  {
    name: "Doanh nghiệp tiêu chuẩn",
    audience: "Đầy đủ nghiệp vụ cho doanh nghiệp đang tăng trưởng",
    price: 1200000,
    features: [
      "Toàn bộ quyền lợi Khởi nghiệp",
      "Hạch toán chứng từ theo gói",
      "Báo cáo tài chính cuối năm",
      "Chuyên viên phụ trách riêng",
      "Nhắc lịch nghĩa vụ thuế",
    ],
    featured: true,
  },
  {
    name: "Kế toán trưởng",
    audience: "Giải pháp toàn diện và đồng hành chuyên sâu",
    price: 3500000,
    features: [
      "Toàn bộ quyền lợi Tiêu chuẩn",
      "Kê khai BHXH & bảng lương",
      "Tư vấn tối ưu chi phí thuế",
      "Đại diện giải trình theo ủy quyền",
      "Báo cáo quản trị theo yêu cầu",
    ],
  },
]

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
          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600">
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
              className={`min-h-11 rounded-lg px-4 text-xs font-bold ${
                !annual ? "bg-[#0B2545] text-white" : "text-slate-700"
              }`}
            >
              Theo quý
            </button>
            <button
              type="button"
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
              className={`flex min-h-11 items-center gap-2 rounded-lg px-4 text-xs font-bold ${
                annual ? "bg-[#0B2545] text-white" : "text-slate-700"
              }`}
            >
              Theo năm <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] text-amber-900">-15%</span>
            </button>
          </div>
        </div>
        <div className="mt-9 grid items-stretch gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative rounded-3xl border bg-white p-6 ${
                plan.featured
                  ? "border-teal-400 shadow-[0_18px_50px_-30px_rgba(13,148,136,.45)]"
                  : "border-slate-200"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-[#0F766E] px-3 py-1 text-[10px] font-bold text-white">
                  PHỔ BIẾN NHẤT
                </span>
              )}
              <h3 className="text-lg font-extrabold text-[#0B2545]">{plan.name}</h3>
              <p className="mt-1 min-h-10 text-xs leading-5 text-slate-600">{plan.audience}</p>
              <p className="mt-5 text-[28px] font-extrabold tracking-tight text-[#0B2545] tabular-nums">
                {money(plan.price * (annual ? 0.85 : 1))}
                <span className="text-xs font-semibold text-slate-500"> / tháng</span>
              </p>
              <p className="mt-1 text-[10px] text-slate-600">
                {annual ? "Thanh toán theo năm, đã áp dụng ưu đãi 15%" : "Thanh toán theo quý"}
              </p>
              <a
                href={consultationHref}
                className={`mt-5 flex min-h-11 items-center justify-center gap-2 rounded-xl text-sm font-bold ${
                  plan.featured
                    ? "bg-[#0F766E] text-white hover:bg-[#115E59]"
                    : "border border-slate-200 text-[#0B2545] hover:bg-slate-50"
                }`}
              >
                Nhận tư vấn <ArrowRight size={14} />
              </a>
              <div className="my-5 border-t border-slate-100" />
              <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                Gói dịch vụ gồm
              </p>
              <ul className="grid gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-xs text-slate-700">
                    <Check size={15} className="shrink-0 text-[#0F766E]" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-4 text-center text-[10px] text-slate-600">
          Mức phí tham khảo áp dụng cho quy mô chứng từ tiêu chuẩn. Giá chưa bao gồm VAT (nếu có).
        </p>
      </div>
    </section>
  )
}

const taxDeadlines = [
  ["Kê khai GTGT & TNCN theo tháng", "Ngày 20 tháng tiếp theo", "Doanh nghiệp kê khai theo tháng"],
  ["Kê khai GTGT & TNCN theo quý", "Ngày cuối tháng đầu quý sau", "Doanh nghiệp nhỏ & vừa kê khai quý"],
  ["Tạm nộp thuế TNDN quý", "Ngày 30 tháng đầu quý sau", "Tổng 4 quý tối thiểu 80% số quyết toán"],
  ["BCTC & Quyết toán thuế TNDN/TNCN", "Ngày cuối tháng thứ 3 năm sau", "Áp dụng theo năm dương lịch"],
] as const

const faqs = [
  [
    "Hộ kinh doanh chuyển đổi lên doanh nghiệp năm 2026–2027 cần chuẩn bị gì?",
    "Lộ trình phụ thuộc quy mô, phương pháp kê khai và chính sách áp dụng tại thời điểm chuyển đổi. Chúng tôi sẽ rà soát hồ sơ, tư vấn loại hình và danh sách chứng từ phù hợp trước khi triển khai.",
  ],
  [
    "Có phát sinh chi phí ngoài gói hàng tháng không?",
    "Báo giá được thống nhất theo phạm vi công việc, số lượng chứng từ và nghiệp vụ đặc thù. Mọi công việc ngoài phạm vi đều được thông báo và xác nhận trước.",
  ],
  [
    "Nếu hóa đơn đầu vào có rủi ro thì xử lý thế nào?",
    "Đội ngũ sẽ rà soát thông tin hóa đơn, đối chiếu hồ sơ liên quan và thông báo các điểm cần xác minh. Không tự ý hạch toán chứng từ chưa đủ căn cứ.",
  ],
  [
    "Doanh nghiệp cần gửi chứng từ bằng cách nào?",
    "Chứng từ có thể gửi qua kênh trực tuyến được thống nhất khi ký hợp đồng. Chuyên viên hướng dẫn cách bàn giao và lịch gửi định kỳ.",
  ],
  [
    "Đại lý thuế có đại diện doanh nghiệp giải trình không?",
    "Có thể hỗ trợ làm việc và giải trình theo phạm vi ủy quyền, hợp đồng dịch vụ và quy định pháp luật hiện hành.",
  ],
]

function downloadChecklist() {
  const content = [
    "CHECKLIST NGHĨA VỤ THUẾ DOANH NGHIỆP (THAM KHẢO) - AN TÍN TAX",
    "================================================================",
    "1. Hàng tháng/quý:",
    "   - Tập hợp hóa đơn đầu vào, đầu ra hợp lệ và sao kê ngân hàng.",
    "   - Đối chiếu chứng từ thanh toán không dùng tiền mặt (>= 20 triệu).",
    "   - Nộp tờ khai thuế GTGT, TNCN đúng hạn (ngày 20 tháng sau / cuối tháng đầu quý sau).",
    "   - Tạm nộp thuế TNDN hàng quý trước ngày 30 tháng đầu quý sau.",
    "2. Cuối năm tài chính:",
    "   - Kiểm kê quỹ tiền mặt, hàng tồn kho, công nợ phải thu/phải trả.",
    "   - Lập Báo cáo tài chính, Quyết toán thuế TNDN & TNCN trước ngày cuối tháng thứ 3 năm sau.",
    "3. Lưu trữ chứng từ:",
    "   - Lưu giữ hóa đơn điện tử (XML/PDF), hợp đồng kinh tế, biên bản nghiệm thu tối thiểu 10 năm.",
    "",
    "Lưu ý: Tài liệu mang tính tham khảo; vui lòng xác nhận kỳ hạn cụ thể theo thông báo của cơ quan thuế.",
  ].join("\n")

  const file = new Blob([content], { type: "text/plain;charset=utf-8" })
  const url = URL.createObjectURL(file)
  const link = document.createElement("a")
  link.href = url
  link.download = "checklist-nghia-vu-thue-an-tin.txt"
  link.click()
  URL.revokeObjectURL(url)
}

function ProcessAndFaq() {
  const [open, setOpen] = useState<number | null>(0)
  const steps = [
    ["01", "Tiếp nhận & khảo sát", "Tìm hiểu mô hình, quy mô và nhu cầu thực tế."],
    ["02", "Ký hợp đồng & bàn giao", "Thống nhất phạm vi dịch vụ, thiết lập quy trình chứng từ online."],
    ["03", "Hạch toán & kê khai", "Thực hiện nghiệp vụ định kỳ, cập nhật tiến độ minh bạch."],
    ["04", "Báo cáo & quyết toán", "Lập BCTC, bàn giao hồ sơ và hỗ trợ quyết toán cuối năm."],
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
              <span className="font-mono text-[11px] font-bold tracking-widest text-[#0F766E]">
                BƯỚC {num}
              </span>
              <h3 className="mt-4 text-sm font-extrabold text-[#0B2545]">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-slate-600">{desc}</p>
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
                <p className="text-xs text-slate-600">
                  Mốc thời gian cơ bản theo năm dương lịch (nếu trùng ngày nghỉ sẽ chuyển sang ngày làm việc kế tiếp).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={downloadChecklist}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 text-xs font-bold text-[#0F766E] transition hover:bg-teal-100"
            >
              <Download size={15} /> Tải Checklist thuế (.txt)
            </button>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600">
                  <th className="py-2.5 pr-4 font-bold">Nghĩa vụ kê khai</th>
                  <th className="py-2.5 pr-4 font-bold">Hạn nộp cơ bản</th>
                  <th className="py-2.5 font-bold">Ghi chú áp dụng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {taxDeadlines.map(([task, due, note]) => (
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
            <h3 className="text-sm font-extrabold text-[#0B2545]">Cam kết trách nhiệm &amp; bảo mật</h3>
            <p className="mt-1 text-xs leading-5 text-slate-700">
              Trách nhiệm xử lý sai sót, cơ chế bồi thường (nếu có) được quy định rõ trong hợp đồng; hồ sơ khách hàng được bảo mật theo chính sách dịch vụ.
            </p>
          </div>
          <a href={consultationHref} className="inline-flex min-h-11 shrink-0 items-center text-sm font-bold text-amber-900">
            Tìm hiểu cam kết <ArrowRight className="ml-1" size={14} />
          </a>
        </div>
      </section>

      <section id="faq" className="bg-[#f6f9fc] py-16">
        <div className="mx-auto grid max-w-[1000px] gap-10 px-5 md:grid-cols-[.7fr_1.3fr] md:px-6">
          <div>
            <span className="eyebrow">GIẢI ĐÁP THẮC MẮC</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B2545]">
              Câu hỏi thường gặp
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Thông tin rõ ràng giúp bạn chủ động hơn trong mỗi quyết định.
            </p>
            <a href={consultationHref} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#0F766E]">
              Hỏi chuyên viên <ArrowRight size={14} />
            </a>
          </div>
          <div className="grid content-start gap-2">
            {faqs.map(([question, answer], index) => (
              <div key={question} className="rounded-xl border border-slate-200 bg-white px-4">
                <button
                  type="button"
                  id={`faq-question-${index}`}
                  onClick={() => setOpen(open === index ? null : index)}
                  className="flex min-h-11 w-full items-center justify-between gap-4 py-3 text-left text-xs font-bold leading-5 text-[#0B2545]"
                  aria-expanded={open === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  {question}
                  <ChevronDown
                    size={16}
                    className={`shrink-0 text-slate-500 transition ${open === index ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  hidden={open !== index}
                >
                  <p className="pb-4 pr-7 text-xs leading-6 text-slate-700">{answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function Footer() {
  return (
    <footer id="contact" className="bg-[#0B2545] text-white">
      <div className="mx-auto max-w-[1240px] px-5 py-12 md:px-6">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.25fr_.8fr_.9fr_1fr]">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-white/10">
                <Landmark size={20} />
              </span>
              <strong className="text-lg font-extrabold">
                an tín<span className="text-teal-300">.</span>
              </strong>
            </div>
            <p className="mt-4 max-w-xs text-xs leading-6 text-slate-300">
              Đối tác kế toán thuế tận tâm, cùng doanh nghiệp Việt an tâm vận hành và phát triển bền vững.
            </p>
            <div className="mt-4 rounded-xl border border-white/15 bg-white/5 p-3 text-[11px] leading-5 text-slate-200">
              <strong className="text-white">{siteConfig.legalName}</strong>
              <br />
              MST: {siteConfig.taxId} · {siteConfig.licenseNumber}
              <br />
              {siteConfig.address}
              <br />
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-semibold text-[#5EEAD4] underline underline-offset-2"
              >
                <MapPin size={13} /> Xem chỉ đường Google Maps
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">Dịch vụ</h3>
            <div className="mt-3 grid gap-1 text-sm text-slate-300">
              <a className="footer-link" href="#services">
                Kế toán thuế trọn gói
              </a>
              <a className="footer-link" href="#services">
                Thành lập doanh nghiệp
              </a>
              <a className="footer-link" href="#services">
                Quyết toán &amp; hoàn thuế
              </a>
              <a className="footer-link" href="#services">
                BHXH &amp; bảng lương
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">Thông tin</h3>
            <div className="mt-3 grid gap-1 text-sm text-slate-300">
              <a className="footer-link" href="#guide">
                Quy trình &amp; Lịch thuế
              </a>
              <a className="footer-link" href="#pricing">
                Bảng giá dịch vụ
              </a>
              <a className="footer-link" href="#faq">
                Câu hỏi thường gặp
              </a>
              <a className="footer-link" href={consultationHref}>
                Yêu cầu liên hệ
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">Kết nối</h3>
            <div className="mt-3 grid gap-1 text-sm text-slate-300">
              <a className="footer-link gap-2" href={siteConfig.phoneHref}>
                <Phone size={14} className="text-[#5EEAD4]" /> Hotline: {siteConfig.phoneDisplay}
              </a>
              <a
                className="footer-link gap-2"
                href={siteConfig.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={14} className="text-[#5EEAD4]" /> Zalo tư vấn
              </a>
              <a className="footer-link gap-2" href={siteConfig.emailHref}>
                <Mail size={14} className="text-[#5EEAD4]" /> {siteConfig.email}
              </a>
              <p className="px-2 py-2 text-xs text-slate-300">
                Giờ làm việc: {siteConfig.openingHoursDisplay}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-3 border-t border-white/10 pt-5">
          <details id="chinh-sach-bao-mat" className="rounded-xl border border-white/10 px-4 py-2">
            <summary className="min-h-11 cursor-pointer py-3 text-xs font-semibold text-white">
              Chính sách bảo mật
            </summary>
            <p className="pb-3 text-xs leading-5 text-slate-300">
              Thông tin liên hệ được tiếp nhận qua biểu mẫu chỉ phục vụ phản hồi tư vấn dịch vụ kế toán thuế. Khách hàng có thể yêu cầu chỉnh sửa hoặc xóa thông tin qua email {siteConfig.email}.
            </p>
          </details>
          <details id="dieu-khoan-su-dung" className="rounded-xl border border-white/10 px-4 py-2">
            <summary className="min-h-11 cursor-pointer py-3 text-xs font-semibold text-white">
              Điều khoản sử dụng
            </summary>
            <p className="pb-3 text-xs leading-5 text-slate-300">
              Nội dung và số liệu ước tính từ các công cụ trên trang chỉ mang tính tham khảo, không thay thế tư vấn pháp lý hoặc thuế cho hồ sơ cụ thể.
            </p>
          </details>
          <div className="flex flex-col justify-between gap-2 pt-2 text-[11px] text-slate-300 sm:flex-row sm:items-center">
            <span>© 2026 {siteConfig.legalName}. Nội dung mang tính tham khảo.</span>
            <span className="flex flex-wrap items-center gap-3">
              <a href="#dieu-khoan-su-dung" className="inline-flex min-h-11 items-center underline underline-offset-2">
                Điều khoản sử dụng
              </a>
              <a href="#chinh-sach-bao-mat" className="inline-flex min-h-11 items-center underline underline-offset-2">
                Chính sách bảo mật
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

const quickAnswers: Record<string, string> = {
  "Phí kế toán": "Phí dịch vụ từ 500.000đ/tháng tùy số lượng hóa đơn và ngành nghề. Bạn có thể ước tính nhanh tại mục Công cụ hoặc gửi form #bao-gia.",
  "Chuyển đổi hộ KD": "Hỗ trợ lộ trình chuyển đổi từ hộ kinh doanh lên doanh nghiệp, đăng ký giấy phép và thiết lập sổ sách ban đầu từ 2.000.000đ.",
  "Lịch nộp tờ khai": "Tờ khai GTGT/TNCN tháng nộp trước ngày 20; theo quý nộp trước ngày cuối tháng đầu quý sau.",
}

function AiChatWidget() {
  const [open, setOpen] = useState(false)
  const [question, setQuestion] = useState("")
  const [hideFab, setHideFab] = useState(true)

  useEffect(() => {
    const checkFormOverlap = () => {
      const target = document.getElementById("bao-gia")
      if (!target) {
        setHideFab(false)
        return
      }
      const rect = target.getBoundingClientRect()
      const inViewport = rect.top < window.innerHeight && rect.bottom > 0
      const hasFocus = target.contains(document.activeElement)
      setHideFab(inViewport || hasFocus)
    }

    checkFormOverlap()
    window.addEventListener("scroll", checkFormOverlap, { passive: true })
    window.addEventListener("resize", checkFormOverlap, { passive: true })
    document.addEventListener("focusin", checkFormOverlap)
    document.addEventListener("focusout", checkFormOverlap)
    return () => {
      window.removeEventListener("scroll", checkFormOverlap)
      window.removeEventListener("resize", checkFormOverlap)
      document.removeEventListener("focusin", checkFormOverlap)
      document.removeEventListener("focusout", checkFormOverlap)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  if (hideFab) return null

  const reply = quickAnswers[question]

  return (
    <>
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        <a
          href={siteConfig.phoneHref}
          className="grid size-11 place-items-center rounded-full border border-slate-200 bg-white text-[#0B2545] shadow-lg transition hover:border-[#0F766E] hover:text-[#0F766E]"
          aria-label={`Gọi hotline ${siteConfig.phoneDisplay}`}
        >
          <Phone size={17} />
        </a>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Đóng trợ lý thuế" : "Mở trợ lý thuế"}
          aria-expanded={open}
          aria-controls="tax-chat-panel"
          className="grid size-12 place-items-center rounded-full bg-[#0F766E] text-white shadow-xl shadow-teal-900/20 transition hover:bg-[#115E59]"
        >
          {open ? <X size={20} /> : <MessageCircle size={20} />}
        </button>
      </div>

      {open && (
        <section
          id="tax-chat-panel"
          role="dialog"
          aria-label="Trợ lý thuế An Tín"
          aria-modal="false"
          className="fixed bottom-[92px] right-5 z-40 flex h-[420px] w-[min(350px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 bg-[#0B2545] p-4 text-white">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-white/10">
                <Sparkles size={18} />
              </span>
              <div>
                <p className="text-sm font-bold">Hỗ trợ nhanh An Tín</p>
                <p className="mt-0.5 text-[10px] text-[#5EEAD4]">Giải đáp cơ bản · Kết nối chuyên viên</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Đóng cửa sổ trợ lý"
              className="grid size-11 place-items-center rounded-lg text-white hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto bg-slate-50 p-4">
            <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white p-3 text-xs leading-5 text-slate-700 shadow-sm">
              Xin chào! Chọn chủ đề bên dưới hoặc kết nối trực tiếp với chuyên viên qua Hotline / Zalo.
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {Object.keys(quickAnswers).map((value) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setQuestion(value)}
                  className="min-h-11 rounded-full border border-teal-200 bg-white px-3 py-2 text-[11px] font-semibold text-[#0F766E] hover:bg-teal-50"
                >
                  {value}
                </button>
              ))}
            </div>
            {question && (
              <div className="mt-3 space-y-2">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#0F766E] p-3 text-xs text-white">
                  {question}
                </div>
                <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-white p-3 text-xs leading-5 text-slate-700 shadow-sm">
                  {reply || "Để được tư vấn chính xác theo hồ sơ doanh nghiệp, vui lòng để lại thông tin tại biểu mẫu hoặc gọi hotline."}
                </div>
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2 border-t border-slate-100 bg-white p-3">
            <a
              href={consultationHref}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-[#0F766E] px-3 text-xs font-bold text-white hover:bg-[#115E59]"
            >
              Gửi form báo giá
            </a>
            <a
              href={siteConfig.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-3 text-xs font-bold text-[#0B2545] hover:bg-slate-50"
            >
              Zalo
            </a>
          </div>
        </section>
      )}
    </>
  )
}

export default function TaxSite() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ProofSection />
        <ServiceTabs />
        <TaxTools />
        <ClientPortalLookup />
        <PricingTable />
        <ProcessAndFaq />
        <section className="bg-white py-14">
          <div className="mx-auto flex max-w-[1040px] flex-col items-start justify-between gap-6 rounded-[28px] bg-[#0B2545] p-7 sm:flex-row sm:items-center sm:p-10">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[.18em] text-[#5EEAD4]">
                BẮT ĐẦU ĐƠN GIẢN
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white">
                Sẵn sàng an tâm về sổ sách?
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Yêu cầu tư vấn phù hợp với quy mô doanh nghiệp của bạn.
              </p>
            </div>
            <a
              href={consultationHref}
              className="flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#0F766E] px-5 text-sm font-bold text-white hover:bg-[#115E59]"
            >
              Đăng ký tư vấn <ArrowRight size={15} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <AiChatWidget />
    </>
  )
}
