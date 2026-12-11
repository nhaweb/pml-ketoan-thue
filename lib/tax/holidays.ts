import { addDays, isSaturday, isSunday } from 'date-fns'

export interface HolidayEntry {
  month: number // 1-12
  day: number
  name: string
  verified: boolean
}

export const FIXED_HOLIDAYS: HolidayEntry[] = [
  { month: 1, day: 1, name: 'Tết Dương lịch', verified: true },
  { month: 4, day: 30, name: 'Ngày Giải phóng miền Nam', verified: true },
  { month: 5, day: 1, name: 'Ngày Quốc tế Lao động', verified: true },
  { month: 9, day: 2, name: 'Ngày Quốc khánh', verified: true },
]

// Ngày nghỉ lễ âm lịch thay đổi theo từng năm — cần đối chiếu lịch nghỉ chính thức hằng năm
export const LUNAR_HOLIDAYS_REF: { isoDate: string; name: string; verified: false }[] = [
  { isoDate: '2026-02-17', name: 'Mùng 1 Tết Bính Ngọ (tham khảo)', verified: false },
  { isoDate: '2026-04-26', name: 'Giỗ Tổ Hùng Vương 2026 (tham khảo)', verified: false },
  { isoDate: '2027-02-06', name: 'Mùng 1 Tết Đinh Mùi (tham khảo)', verified: false },
  { isoDate: '2027-04-16', name: 'Giỗ Tổ Hùng Vương 2027 (tham khảo)', verified: false },
]

export function isVietnamHolidayOrWeekend(date: Date): boolean {
  if (isSaturday(date) || isSunday(date)) return true
  const m = date.getMonth() + 1
  const d = date.getDate()
  if (FIXED_HOLIDAYS.some((h) => h.month === m && h.day === d)) return true
  const iso = `${date.getFullYear()}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
  return LUNAR_HOLIDAYS_REF.some((h) => h.isoDate === iso)
}

export function nextBusinessDay(date: Date): Date {
  let cursor = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  for (let i = 0; i < 14; i++) {
    if (!isVietnamHolidayOrWeekend(cursor)) return cursor
    cursor = addDays(cursor, 1)
  }
  return cursor
}
