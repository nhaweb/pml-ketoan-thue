import { format } from 'date-fns'
import { describe, expect, it } from 'vitest'
import { calculateCit } from '@/lib/tax/cit'
import { getUpcomingDeadlines } from '@/lib/tax/deadlines'
import { calculateHkd2026 } from '@/lib/tax/hkd'
import { generateTaxCalendarIcs } from '@/lib/tax/ics'
import { calculatePit2026 } from '@/lib/tax/pit'
import { PIT_RULES_2026 } from '@/lib/tax/rules'
import { calculateVat } from '@/lib/tax/vat'

describe('PIT 2026 engine (Luật 109/2025/QH15 Điều 9 & 10)', () => {
  it('uses 15.5M personal and 6.2M dependent deductions', () => {
    expect(PIT_RULES_2026.personalDeduction.amount).toBe(15_500_000)
    expect(PIT_RULES_2026.dependentDeduction.amount).toBe(6_200_000)
  })

  it('computes 35M / 1 NPT / 3.675M = 481,250đ', () => {
    const res = calculatePit2026({
      grossIncome: 35_000_000,
      mandatoryInsurance: 3_675_000,
      dependents: 1,
    })
    expect(res.taxableIncome).toBe(9_625_000)
    expect(res.totalTax).toBe(481_250)
  })

  it('computes 80M / 2 NPT / 8.4M = 5,240,000đ', () => {
    const res = calculatePit2026({
      grossIncome: 80_000_000,
      mandatoryInsurance: 8_400_000,
      dependents: 2,
    })
    expect(res.taxableIncome).toBe(43_700_000)
    expect(res.totalTax).toBe(5_240_000)
  })

  it('computes 150M / 0 NPT / 15.75M = 27,062,500đ', () => {
    const res = calculatePit2026({
      grossIncome: 150_000_000,
      mandatoryInsurance: 15_750_000,
      dependents: 0,
    })
    expect(res.taxableIncome).toBe(118_750_000)
    expect(res.totalTax).toBe(27_062_500)
  })
})

describe('CIT & VAT engines', () => {
  it('calculates 20% CIT on positive profit', () => {
    const res = calculateCit({ revenue: 500_000_000, deductibleExpense: 380_000_000 })
    expect(res.taxableProfit).toBe(120_000_000)
    expect(res.taxAmount).toBe(24_000_000)
  })

  it('calculates VAT for deduction and direct methods', () => {
    const ded = calculateVat({
      method: 'deduction',
      revenue: 500_000_000,
      outputRate: 0.1,
      inputVat: 22_000_000,
      directRate: 0.01,
    })
    expect(ded.taxPayable).toBe(28_000_000)

    const dir = calculateVat({
      method: 'direct',
      revenue: 200_000_000,
      outputRate: 0.1,
      inputVat: 0,
      directRate: 0.01,
    })
    expect(dir.taxPayable).toBe(2_000_000)
  })
})

describe('HKD 2026 engine (NĐ 68/2026/NĐ-CP)', () => {
  it('exempts revenue <= 500M VND/year', () => {
    const res = calculateHkd2026({ annualRevenue: 500_000_000, sectorKey: 'phan-phoi-hang-hoa' })
    expect(res.isExempt).toBe(true)
    expect(res.totalEstimatedTax).toBe(0)
  })

  it('calculates VAT on full revenue and PIT on excess above 500M (650M retail = 7.25M)', () => {
    const res = calculateHkd2026({ annualRevenue: 650_000_000, sectorKey: 'phan-phoi-hang-hoa' })
    expect(res.isExempt).toBe(false)
    expect(res.estimatedVat).toBe(6_500_000)
    expect(res.estimatedPit).toBe(750_000)
    expect(res.totalEstimatedTax).toBe(7_250_000)
  })
})

describe('Tax deadlines (NĐ 252/2026/NĐ-CP) & ICS', () => {
  it('sets Q2/Q3 CIT provisional due dates to end of month (31/07 and 02/11)', () => {
    const items = getUpcomingDeadlines(2026, 'dn-quy').filter(
      (i) => i.key.startsWith('cit-quarterly-provisional'),
    )
    const q2 = items.find((i) => i.periodLabel === 'Quý 2/2026')
    const q3 = items.find((i) => i.periodLabel === 'Quý 3/2026')
    expect(format(q2!.adjustedDueDate, 'dd/MM/yyyy')).toBe('31/07/2026')
    expect(format(q3!.adjustedDueDate, 'dd/MM/yyyy')).toBe('02/11/2026')
  })

  it('generates valid ICS output', () => {
    const items = getUpcomingDeadlines(2026, 'dn-quy')
    const ics = generateTaxCalendarIcs(items.slice(0, 2))
    expect(ics).toContain('BEGIN:VCALENDAR')
    expect(ics).toContain('BEGIN:VEVENT')
    expect(ics).toContain('END:VCALENDAR')
  })
})
