'use client'

import Link from 'next/link'
import Script from 'next/script'
import { useEffect, useState } from 'react'

const STORAGE_KEY = 'antin_cookie_consent'

export function CookieNotice({ gaId }: { gaId?: string }) {
  const [choice, setChoice] = useState<'accepted' | 'declined' | 'pending'>('accepted')

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'accepted' || saved === 'declined') {
        setChoice(saved)
      } else {
        setChoice('pending')
      }
    } catch {
      setChoice('pending')
    }
  }, [])

  function decide(next: 'accepted' | 'declined') {
    setChoice(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage errors
    }
  }

  return (
    <>
      {gaId && choice === 'accepted' && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
          </Script>
        </>
      )}

      {choice === 'pending' && (
        <aside
          aria-label="Thông báo cookie"
          className="fixed bottom-16 left-4 right-4 z-30 mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xl md:bottom-5 md:left-5 md:right-auto"
        >
          <p className="text-xs leading-5 text-slate-700">
            Website dùng cookie kỹ thuật và đo lường ẩn danh để cải thiện trải nghiệm. Xem{' '}
            <Link href="/chinh-sach-bao-mat" className="font-semibold text-[#0F766E] underline">
              Chính sách bảo mật
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => decide('accepted')}
              className="min-h-11 cursor-pointer rounded-xl bg-[#0F766E] px-4 text-xs font-bold text-white hover:bg-[#115E59]"
            >
              Đồng ý
            </button>
            <button
              type="button"
              onClick={() => decide('declined')}
              className="min-h-11 cursor-pointer rounded-xl border border-slate-200 px-4 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Chỉ dùng thiết yếu
            </button>
          </div>
        </aside>
      )}
    </>
  )
}
