'use client'

import { ArrowRight, MessageCircle, Phone } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { site } from '@/content/site'
import { trackEvent } from '@/lib/analytics'

export function FloatingCta() {
  const pathname = usePathname()
  const [formInView, setFormInView] = useState(false)
  const [hasForm, setHasForm] = useState(false)

  useEffect(() => {
    if (!site.zalo.verified && process.env.NODE_ENV !== 'production') {
      console.warn('[AnTinTax] site.zalo.verified=false — đang dùng link Zalo placeholder.')
    }
  }, [])

  useEffect(() => {
    const formEl = document.getElementById('bao-gia')
    setHasForm(Boolean(formEl))
    if (!formEl || !('IntersectionObserver' in window)) {
      setFormInView(false)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setFormInView(entry.isIntersecting)
      },
      { threshold: 0.1 },
    )
    observer.observe(formEl)
    return () => observer.disconnect()
  }, [pathname])

  if (pathname === '/cam-on') return null

  const quoteHref = hasForm ? '#bao-gia' : '/lien-he#bao-gia'

  return (
    <>
      {/* Mobile (<768px) fixed bottom CTA bar */}
      {!formInView && (
        <div
          className="fixed inset-x-0 bottom-0 z-40 flex min-h-14 items-center gap-2 border-t border-slate-200 bg-white/95 px-3 py-1.5 backdrop-blur-md md:hidden"
          style={{ paddingBottom: 'max(0.375rem, env(safe-area-inset-bottom))' }}
        >
          <a
            href={`tel:${site.hotline.tel}`}
            onClick={() => trackEvent('cta_click', { type: 'call', page: pathname })}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-bold text-[#0B2545]"
          >
            <Phone size={15} className="text-[#0F766E]" /> Gọi ngay
          </a>
          <a
            href={site.zalo.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('cta_click', { type: 'zalo', page: pathname })}
            className="zalo-pulse inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 text-[13px] font-bold text-[#0B2545]"
          >
            <MessageCircle size={15} className="text-[#0F766E]" /> Zalo
          </a>
          <Link
            href={quoteHref}
            onClick={() => trackEvent('cta_click', { type: 'quote', page: pathname })}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-3 text-xs font-bold text-white"
          >
            Nhận báo giá <ArrowRight size={14} />
          </Link>
        </div>
      )}

      {/* Desktop (>=768px) floating bottom-right buttons */}
      {!formInView && (
        <div className="fixed bottom-5 right-5 z-40 hidden flex-col items-end gap-2.5 md:flex">
          <a
            href={site.zalo.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`Nhắn Zalo ${site.brand}`}
            aria-label="Nhắn Zalo tư vấn"
            onClick={() => trackEvent('cta_click', { type: 'zalo', page: pathname })}
            className="zalo-pulse grid size-12 place-items-center rounded-full border border-slate-200 bg-white text-[#0B2545] shadow-lg transition hover:border-[#0F766E] hover:text-[#0F766E]"
          >
            <MessageCircle size={20} />
          </a>
          <a
            href={`tel:${site.hotline.tel}`}
            title={`Gọi ${site.hotline.display}`}
            aria-label={`Gọi hotline ${site.hotline.display}`}
            onClick={() => trackEvent('cta_click', { type: 'call', page: pathname })}
            className="grid size-12 place-items-center rounded-full bg-[#0F766E] text-white shadow-xl shadow-teal-900/20 transition hover:bg-[#115E59]"
          >
            <Phone size={20} />
          </a>
        </div>
      )}
    </>
  )
}
