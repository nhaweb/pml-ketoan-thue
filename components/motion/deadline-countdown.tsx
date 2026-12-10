'use client'

import { format } from 'date-fns'
import { CalendarClock } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getUpcomingDeadlines } from '@/lib/tax/deadlines'

export function DeadlineCountdown() {
  const [info, setInfo] = useState<{
    label: string
    periodLabel: string
    dueStr: string
    daysLeft: number
  } | null>(null)

  useEffect(() => {
    // Compute today's date in Asia/Ho_Chi_Minh
    const vnDateStr = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date())
    const [y, m, d] = vnDateStr.split('-').map(Number)
    const today = new Date(y, m - 1, d)

    const all = [
      ...getUpcomingDeadlines(y, 'dn-quy'),
      ...getUpcomingDeadlines(y + 1, 'dn-quy'),
    ]
    const next = all.find((item) => item.adjustedDueDate.getTime() >= today.getTime())
    if (!next) return

    const daysLeft = Math.max(
      0,
      Math.ceil((next.adjustedDueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)),
    )
    setInfo({
      label: next.label,
      periodLabel: next.periodLabel,
      dueStr: format(next.adjustedDueDate, 'dd/MM/yyyy'),
      daysLeft,
    })
  }, [])

  if (!info) return null

  return (
    <Link
      href="/lich-thue"
      className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-xl border border-teal-200 bg-white px-3.5 py-2.5 text-[13px] text-[#0B2545] shadow-sm transition hover:border-[#0F766E]"
    >
      <CalendarClock size={16} className="shrink-0 text-[#0F766E]" />
      <span>
        Kỳ tới: <strong>{info.periodLabel}</strong> · Còn{' '}
        <strong className="tabular-nums text-[#0F766E]">{info.daysLeft} ngày</strong> ({info.dueStr})
      </span>
    </Link>
  )
}
