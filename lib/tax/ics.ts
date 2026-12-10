import { format } from 'date-fns'
import type { ComputedDeadlineItem } from './deadlines'

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
}

export function generateTaxCalendarIcs(items: ComputedDeadlineItem[]): string {
  const nowStamp = format(new Date(), "yyyyMMdd'T'HHmmss'Z'")
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//PML Tax//Lich Thue Viet Nam//VI',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ]

  for (const item of items) {
    const dt = format(item.adjustedDueDate, 'yyyyMMdd')
    const summary = escapeIcsText(`${item.label} (${item.periodLabel})`)
    const description = escapeIcsText(
      `${item.note ?? ''} — Lưu ý: lịch tham khảo từ PML Tax.`,
    )
    lines.push(
      'BEGIN:VEVENT',
      `UID:${item.key}@pml.tax`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART;VALUE=DATE:${dt}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      'END:VEVENT',
    )
  }

  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}
