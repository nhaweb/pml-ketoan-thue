import { describe, expect, it } from 'vitest'
import { calculateCit } from '@/lib/tax/cit'
import { getUpcomingDeadlines } from '@/lib/tax/deadlines'
import { calculateHkd2026 } from '@/lib/tax/hkd'
import { generateTaxCalendarIcs } from '@/lib/tax/ics'
import { calculatePit2026 } from '@/lib/tax/pit'
import { PIT_RULES_2026 } from '@/lib/tax/rules'
import { calculateVat } from '@/lib/tax/vat'

describe('PIT 2026 engine', () => {
  it('uses 15.5M personal and 6.2M dependent deductions', () => {
    expect(PIT_RULES_2026.personalDeduction.amount).toBe(15_500_000)
    expect(PIT_RULES_2026.dependentDeduction.amount).toBe(6_200_000)
  })

  it('returns 0 tax when gross <= deductions + insurance', () => {
    const res = calculatePit2026({
      grossIncome: 25_000_000,
      mandatoryInsurance: 3_300_000,
      dependents: 1,
    })
    expect(res.taxableIncome).toBe(0)
    expect(res.totalTax).toBe(0)
  })

  it('computes 5-bracket progressive tax accurately', () => {
    // 50M gross - 3.5M ins - 15.5M - 6.2M (1 dep) = 24.8M taxable
    // Tier 1 (10M * 5%) = 500k; Tier 2 (14.8M * 15%) = 2.22M => total 2.72M
    const res = calculatePit2026({
      grossIncome: 50_000_000,
      mandatoryInsurance: 3_500_000,
      dependents: 1,
    })
    expect(res.taxableIncome).toBe(24_800_000)
    expect(res.totalTax).toBe(2_720_000)
    expect(res.breakdown).toHaveLength(2)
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

describe('HKD 2026 engine', () => {
  it('exempts revenue <= 500M VND/year', () => {
    const res = calculateHkd2026({ annualRevenue: 500_000_000, sectorKey: 'phan-phoi-hang-hoa' })
    expect(res.isExempt).toBe(true)
    expect(res.totalEstimatedTax).toBe(0)
  })

  it('calculates tax on excess above 500M', () => {
    const res = calculateHkd2026({ annualRevenue: 700_000_000, sectorKey: 'phan-phoi-hang-hoa' })
    expect(res.isExempt).toBe(false)
    expect(res.taxableRevenue).toBe(200_000_000)
    expect(res.estimatedVat).toBe(2_000_000)
    expect(res.estimatedPit).toBe(1_000_000)
  })
})

describe('Tax deadlines & ICS', () => {
  it('generates deadlines and valid ICS output', () => {
    const items = getUpcomingDeadlines(2026, 'dn-quy')
    expect(items.length).toBeGreaterThan(0)
    const ics = generateTaxCalendarIcs(items.slice(0, 2))
    expect(ics).toContain('BEGIN:VCALENDAR')
    expect(ics).toContain('BEGIN:VEVENT')
    expect(ics).toContain('END:VCALENDAR')
  })
})
