import { endOfMonth } from 'date-fns'
import type { Deadline, DeadlineEntityType } from '@/lib/types'
import { nextBusinessDay } from './holidays'

export const TAX_DEADLINES: Deadline[] = [
  {
    key: 'vat-pit-monthly',
    label: 'Kê khai thuế GTGT & TNCN theo tháng',
    appliesTo: ['dn-thang', 'to-chuc-tra-thu-nhap'],
    rule: { type: 'monthly', day: 20 },
    note: 'Nộp chậm nhất ngày 20 của tháng tiếp theo tháng phát sinh nghĩa vụ thuế.',
    verified: true,
    source: 'Luật Quản lý thuế 108/2025/QH15 & Nghị định 252/2026/NĐ-CP Điều 10',
  },
  {
    key: 'vat-pit-quarterly',
    label: 'Kê khai thuế GTGT & TNCN theo quý',
    appliesTo: ['dn-quy', 'to-chuc-tra-thu-nhap'],
    rule: { type: 'quarterly', endOfMonth: true, monthOffset: 1 },
    note: 'Nộp chậm nhất ngày cuối cùng của tháng đầu quý tiếp theo.',
    verified: true,
    source: 'Luật Quản lý thuế 108/2025/QH15 & Nghị định 252/2026/NĐ-CP Điều 10',
  },
  {
    key: 'cit-quarterly-provisional',
    label: 'Tạm nộp thuế TNDN hàng quý',
    appliesTo: ['dn-thang', 'dn-quy'],
    rule: { type: 'quarterly', endOfMonth: true, monthOffset: 1 },
    note: 'Nộp chậm nhất ngày cuối cùng của tháng đầu quý sau; tổng tạm nộp 4 quý tối thiểu 80% số quyết toán năm.',
    verified: true,
    source: 'Nghị định 252/2026/NĐ-CP Điều 24',
  },
  {
    key: 'cit-pit-annual-org',
    label: 'Quyết toán thuế TNDN, TNCN & BCTC năm (Tổ chức)',
    appliesTo: ['dn-thang', 'dn-quy', 'to-chuc-tra-thu-nhap'],
    rule: { type: 'yearly', endOfMonth: true, monthOffset: 3 },
    note: 'Ngày cuối cùng của tháng thứ 3 kể từ ngày kết thúc năm dương lịch.',
    verified: true,
    source: 'Luật Quản lý thuế 108/2025/QH15 & Nghị định 252/2026/NĐ-CP',
  },
  {
    key: 'pit-annual-individual',
    label: 'Quyết toán thuế TNCN cá nhân tự quyết toán',
    appliesTo: ['ca-nhan'],
    rule: { type: 'yearly', endOfMonth: true, monthOffset: 4 },
    note: 'Ngày cuối cùng của tháng thứ 4 kể từ ngày kết thúc năm dương lịch.',
    verified: true,
    source: 'Luật Quản lý thuế 108/2025/QH15 & Nghị định 252/2026/NĐ-CP',
  },
  {
    key: 'hkd-periodic-2026',
    label: 'Kê khai nghĩa vụ thuế Hộ kinh doanh (sau bỏ thuế khoán)',
    appliesTo: ['hkd'],
    rule: { type: 'quarterly', endOfMonth: true, monthOffset: 1 },
    note: 'Hộ kinh doanh doanh thu > 500 triệu/năm kê khai theo quý (ngày cuối tháng đầu quý sau); HKD ≤ 500 triệu thông báo doanh thu năm chậm nhất 31/01 năm sau.',
    verified: true,
    source: 'Nghị định 68/2026/NĐ-CP Điều 8 khoản 3',
  },
]

export interface ComputedDeadlineItem {
  key: string
  label: string
  periodLabel: string
  rawDueDate: Date
  adjustedDueDate: Date
  note?: string
  verified: boolean
  source?: string
}

export function getUpcomingDeadlines(
  year: number,
  entityFilter?: DeadlineEntityType,
): ComputedDeadlineItem[] {
  const items: ComputedDeadlineItem[] = []
  const filtered = entityFilter
    ? TAX_DEADLINES.filter((d) => d.appliesTo.includes(entityFilter))
    : TAX_DEADLINES

  for (const dl of filtered) {
    if (dl.rule.type === 'monthly') {
      const day = dl.rule.day ?? 20
      for (let m = 0; m < 12; m++) {
        const dueMonth = m + 1
        const dueYear = dueMonth > 11 ? year + 1 : year
        const normalizedMonth = dueMonth % 12
        const raw = new Date(dueYear, normalizedMonth, day)
        items.push({
          key: `${dl.key}-${year}-${m + 1}`,
          label: dl.label,
          periodLabel: `Tháng ${m + 1}/${year}`,
          rawDueDate: raw,
          adjustedDueDate: nextBusinessDay(raw),
          note: dl.note,
          verified: dl.verified,
          source: dl.source,
        })
      }
    } else if (dl.rule.type === 'quarterly') {
      for (let q = 1; q <= 4; q++) {
        const dueMonth = q * 3 // Q1->Apr(3), Q2->Jul(6), Q3->Oct(9), Q4->Jan next year(0)
        const dueYear = q === 4 ? year + 1 : year
        const normalizedMonth = dueMonth % 12
        const raw = dl.rule.endOfMonth
          ? endOfMonth(new Date(dueYear, normalizedMonth, 1))
          : new Date(dueYear, normalizedMonth, dl.rule.day ?? 30)
        items.push({
          key: `${dl.key}-${year}-Q${q}`,
          label: dl.label,
          periodLabel: `Quý ${q}/${year}`,
          rawDueDate: raw,
          adjustedDueDate: nextBusinessDay(raw),
          note: dl.note,
          verified: dl.verified,
          source: dl.source,
        })
      }
    } else if (dl.rule.type === 'yearly') {
      const monthIdx = (dl.rule.monthOffset ?? 3) - 1
      const dueYear = year + 1
      const raw = dl.rule.endOfMonth
        ? endOfMonth(new Date(dueYear, monthIdx, 1))
        : new Date(dueYear, monthIdx, dl.rule.day ?? 31)
      items.push({
        key: `${dl.key}-${year}`,
        label: dl.label,
        periodLabel: `Năm ${year}`,
        rawDueDate: raw,
        adjustedDueDate: nextBusinessDay(raw),
        note: dl.note,
        verified: dl.verified,
        source: dl.source,
      })
    }
  }

  return items.sort((a, b) => a.adjustedDueDate.getTime() - b.adjustedDueDate.getTime())
}
