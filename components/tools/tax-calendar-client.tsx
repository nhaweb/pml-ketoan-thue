'use client'

import { format } from 'date-fns'
import { AlertTriangle, Calendar, CheckCircle2, Download } from 'lucide-react'
import { useMemo, useState } from 'react'
import { getUpcomingDeadlines } from '@/lib/tax/deadlines'
import { generateTaxCalendarIcs } from '@/lib/tax/ics'
import type { DeadlineEntityType } from '@/lib/types'

const ENTITY_OPTIONS: { value: DeadlineEntityType | 'all'; label: string }[] = [
  { value: 'all', label: 'Tất cả đối tượng' },
  { value: 'dn-quy', label: 'Doanh nghiệp kê khai theo quý' },
  { value: 'dn-thang', label: 'Doanh nghiệp kê khai theo tháng' },
  { value: 'hkd', label: 'Hộ kinh doanh' },
  { value: 'to-chuc-tra-thu-nhap', label: 'Tổ chức trả thu nhập (TNCN)' },
  { value: 'ca-nhan', label: 'Cá nhân tự quyết toán' },
]

export function TaxCalendarClient() {
  const [entity, setEntity] = useState<DeadlineEntityType | 'all'>('dn-quy')
  const [year, setYear] = useState(2026)

  const items = useMemo(
    () => getUpcomingDeadlines(year, entity === 'all' ? undefined : entity),
    [year, entity],
  )

  function handleExportIcs() {
    const ics = generateTaxCalendarIcs(items)
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `lich-thue-an-tin-${year}-${entity}.ics`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-end">
        <div className="grid gap-4 sm:grid-cols-2 sm:flex-1">
          <label className="form-label" htmlFor="calendar-entity">
            Đối tượng kê khai
            <select
              id="calendar-entity"
              className="form-input"
              value={entity}
              onChange={(e) => setEntity(e.target.value as DeadlineEntityType | 'all')}
            >
              {ENTITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
          <label className="form-label" htmlFor="calendar-year">
            Năm tính thuế
            <select
              id="calendar-year"
              className="form-input"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
            >
              <option value={2026}>Năm 2026</option>
              <option value={2027}>Năm 2027</option>
            </select>
          </label>
        </div>

        <button
          type="button"
          onClick={handleExportIcs}
          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 text-xs font-bold text-white hover:bg-[#115E59]"
        >
          <Download size={15} /> Xuất file lịch (.ics)
        </button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <caption className="border-b border-slate-100 px-6 py-4 text-left text-sm font-extrabold text-[#0B2545]">
              <span className="inline-flex items-center gap-2">
                <Calendar size={16} className="text-[#0F766E]" />
                Danh sách mốc nộp tờ khai ({items.length} mốc)
              </span>
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="px-6 py-3 font-bold">Kỳ</th>
                <th className="px-6 py-3 font-bold">Nghĩa vụ thuế</th>
                <th className="px-6 py-3 font-bold">Hạn nộp (đã tính ngày nghỉ)</th>
                <th className="px-6 py-3 font-bold">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item) => (
                <tr key={item.key} className="hover:bg-slate-50/70">
                  <td className="px-6 py-3.5 font-semibold text-slate-700">{item.periodLabel}</td>
                  <td className="px-6 py-3.5">
                    <strong className="block text-[#0B2545]">{item.label}</strong>
                    {item.note && <span className="text-[11px] text-slate-600">{item.note}</span>}
                  </td>
                  <td className="px-6 py-3.5 font-bold tabular-nums text-[#0F766E]">
                    {format(item.adjustedDueDate, 'dd/MM/yyyy')}
                  </td>
                  <td className="px-6 py-3.5">
                    {item.verified ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-bold text-[#0F766E]">
                        <CheckCircle2 size={12} /> Theo Luật QLT
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800">
                        <AlertTriangle size={12} /> Tham khảo (chờ HD)
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
