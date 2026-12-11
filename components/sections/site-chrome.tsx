'use client'

import {
  ArrowRight,
  BadgeCheck,
  Landmark,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { SERVICES } from '@/content/services'
import { site } from '@/content/site'

export function Brand() {
  return (
    <Link href="/#top" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3" aria-label={`${site.brand} - Trang chủ`}>
      <span className="grid size-10 place-items-center rounded-2xl bg-[#0B2545] text-white sm:size-11">
        <Landmark size={20} strokeWidth={1.75} />
      </span>
      <span className="leading-tight">
        <strong className="block text-[18px] font-extrabold tracking-tight text-[#0B2545]">
          pml<span className="text-[#0F766E]">.</span>
        </strong>
        <span className="hidden whitespace-nowrap text-[13px] font-bold uppercase tracking-[.06em] text-slate-600 min-[400px]:block">
          Tax &amp; Accounting
        </span>
      </span>
    </Link>
  )
}

export function Header({ isHome = true }: { isHome?: boolean }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const prefix = isHome ? '' : '/'

  const links = [
    ['Dịch vụ', `${prefix}#services`],
    ['Bảng giá', '/bang-gia'],
    ['Công cụ', `${prefix}#tools`],
    ['Hộ kinh doanh', '/ho-kinh-doanh'],
    ['Lịch thuế', '/lich-thue'],
    ['Tin tức', '/tin-tuc'],
    ['Giới thiệu', '/ve-chung-toi'],
    ['Liên hệ', '/lien-he'],
  ] as const

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header
      id="top"
      data-scrolled={scrolled}
      className="site-header sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-[#0B2545] focus:px-3 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Chuyển tới nội dung chính
      </a>
      <div className="hidden border-b border-slate-100 bg-[#f8fafc] md:block">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 text-sm font-medium text-slate-600">
          <div className="flex items-center gap-4">
            <a
              href={`tel:${site.hotline.tel}`}
              className="inline-flex min-h-11 items-center gap-2 hover:text-[#0F766E]"
            >
              <Phone size={14} className="text-[#0F766E]" />
              {site.hotline.display}
            </a>
            <a
              href={site.zalo.url}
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
            {site.license.show ? `${site.license.value} · ` : ''}Đồng hành cùng doanh nghiệp Việt
          </span>
        </div>
      </div>

      <div className="site-header-inner mx-auto flex max-w-[1240px] min-w-0 items-center justify-between gap-2 px-4 sm:gap-3 sm:px-5 md:px-6">
        <Brand />
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-3.5 xl:flex">
          {links.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="inline-flex min-h-11 items-center whitespace-nowrap text-[15px] font-semibold text-slate-700 transition hover:text-[#0F766E]"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={`${prefix}#bao-gia`}
            className="hidden min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0F766E] px-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#115E59] min-[420px]:inline-flex sm:px-4"
          >
            Nhận báo giá <ArrowRight size={15} />
          </Link>
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-xl border border-slate-200 text-slate-700 xl:hidden"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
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
          className="grid gap-1 border-t border-slate-100 bg-white p-4 xl:hidden"
        >
          {links.map(([label, href]) => (
            <Link
              key={label}
              onClick={() => setOpen(false)}
              href={href}
              className="flex min-h-11 items-center rounded-lg px-3 text-[15px] font-semibold text-slate-700 hover:bg-slate-50"
            >
              {label}
            </Link>
          ))}
          <Link
            onClick={() => setOpen(false)}
            href={`${prefix}#bao-gia`}
            className="mt-1 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 text-sm font-bold text-white hover:bg-[#115E59]"
          >
            Nhận báo giá <ArrowRight size={15} />
          </Link>
        </nav>
      )}
    </header>
  )
}

export function Footer() {
  return (
    <footer id="contact" className="bg-[#0B2545] text-white">
      <div className="mx-auto max-w-[1240px] px-5 py-12 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_.9fr_.8fr_.8fr_.9fr]">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-white/10">
                <Landmark size={20} />
              </span>
              <strong className="text-lg font-extrabold">
                pml<span className="text-teal-300">.</span>
              </strong>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-300">
              Đối tác kế toán thuế tận tâm, cùng doanh nghiệp Việt an tâm vận hành và phát triển bền vững.
            </p>
            <div className="mt-4 rounded-xl border border-white/15 bg-white/5 p-3 text-[13px] leading-6 text-slate-200">
              <strong className="text-white">{site.legalName.value}</strong>
              <br />
              {site.taxCode.show ? (
                <>
                  MST: {site.taxCode.value}
                  {site.license.show ? ` · ${site.license.value}` : ''}
                  <br />
                </>
              ) : (
                <>
                  Thông tin pháp nhân &amp; MST chính thức đang được cập nhật.
                  <br />
                </>
              )}
              {site.address.value}
              <br />
              <a
                href={site.address.mapUrl}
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
            <div className="mt-3 grid gap-0.5 text-[13px] text-slate-300">
              {SERVICES.map((svc) => (
                <Link key={svc.slug} className="footer-link" href={`/dich-vu/${svc.slug}`}>
                  {svc.title}
                </Link>
              ))}
              <Link className="footer-link" href="/ho-kinh-doanh">
                Hộ kinh doanh 2026
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">Công cụ</h3>
            <div className="mt-3 grid gap-0.5 text-[13px] text-slate-300">
              <Link className="footer-link" href="/#tools">
                Ước tính phí kế toán
              </Link>
              <Link className="footer-link" href="/#tools">
                Tính thuế TNCN (2026)
              </Link>
              <Link className="footer-link" href="/#tools">
                Ước tính TNDN / GTGT
              </Link>
              <Link className="footer-link" href="/lich-thue">
                Lịch nộp tờ khai (.ics)
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">Công ty</h3>
            <div className="mt-3 grid gap-0.5 text-[13px] text-slate-300">
              <Link className="footer-link" href="/ve-chung-toi">
                Giới thiệu &amp; Đội ngũ
              </Link>
              <Link className="footer-link" href="/cam-ket">
                Cam kết &amp; Bảo mật
              </Link>
              <Link className="footer-link" href="/bang-gia">
                Bảng giá chi tiết
              </Link>
              <Link className="footer-link" href="/tin-tuc">
                Tin tức &amp; Cẩm nang
              </Link>
              <Link className="footer-link" href="/lien-he">
                Liên hệ
              </Link>
              <Link className="footer-link text-slate-400" href="/cong-khach-hang">
                Cổng khách hàng (Bản xem trước)
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">Kết nối</h3>
            <div className="mt-3 grid gap-0.5 text-[13px] text-slate-300">
              <a className="footer-link gap-2" href={`tel:${site.hotline.tel}`}>
                <Phone size={14} className="text-[#5EEAD4]" /> Hotline: {site.hotline.display}
              </a>
              <a
                className="footer-link gap-2"
                href={site.zalo.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={14} className="text-[#5EEAD4]" /> Zalo tư vấn
              </a>
              <a className="footer-link gap-2" href={`mailto:${site.email.value}`}>
                <Mail size={14} className="text-[#5EEAD4]" /> {site.email.value}
              </a>
              <p className="px-2 py-2 text-[13px] text-slate-300">
                Giờ làm việc: {site.workingHours.label}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-3 border-t border-white/10 pt-5">
          <details id="chinh-sach-bao-mat" className="rounded-xl border border-white/10 px-4 py-2">
            <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-white">
              Chính sách bảo mật
            </summary>
            <p className="pb-3 text-[13px] leading-6 text-slate-300">
              Thông tin liên hệ được tiếp nhận qua biểu mẫu chỉ phục vụ phản hồi tư vấn dịch vụ kế toán thuế. Xem chi tiết tại{' '}
              <Link href="/chinh-sach-bao-mat" className="text-[#5EEAD4] underline">
                trang Chính sách bảo mật
              </Link>
              .
            </p>
          </details>
          <details id="dieu-khoan-su-dung" className="rounded-xl border border-white/10 px-4 py-2">
            <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-white">
              Điều khoản sử dụng
            </summary>
            <p className="pb-3 text-[13px] leading-6 text-slate-300">
              Nội dung và số liệu ước tính từ các công cụ trên trang chỉ mang tính tham khảo. Xem chi tiết tại{' '}
              <Link href="/dieu-khoan-su-dung" className="text-[#5EEAD4] underline">
                trang Điều khoản sử dụng
              </Link>
              .
            </p>
          </details>
          <div className="flex flex-col justify-between gap-2 pt-2 text-[13px] text-slate-300 sm:flex-row sm:items-center">
            <span>© 2026 {site.legalName.value}. Nội dung mang tính tham khảo.</span>
            <span className="flex flex-wrap items-center gap-3">
              <Link href="/dieu-khoan-su-dung" className="inline-flex min-h-11 items-center underline underline-offset-2">
                Điều khoản sử dụng
              </Link>
              <Link href="/chinh-sach-bao-mat" className="inline-flex min-h-11 items-center underline underline-offset-2">
                Chính sách bảo mật
              </Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function MobileStickyCta() {
  return null
}
