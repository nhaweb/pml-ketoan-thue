import { HKD_RULES_2026 } from './rules'

export interface HkdInput {
  annualRevenue: number
  sectorKey: string
  method?: 'revenue_rate' | 'profit_15'
  annualExpense?: number
}

export interface HkdResult {
  method: 'revenue_rate' | 'profit_15'
  annualRevenue: number
  exemptThreshold: number
  pitTaxableRevenue: number
  isExempt: boolean
  vatRate: number
  pitRate: number
  estimatedVat: number
  estimatedPit: number
  totalEstimatedTax: number
  requiresMandatoryEInvoice: boolean
  verified: boolean
}

export function calculateHkd2026(input: HkdInput): HkdResult {
  const annualRevenue = Math.max(0, input.annualRevenue)
  const exemptThreshold = HKD_RULES_2026.annualExemptThreshold.amount
  const isExempt = annualRevenue <= exemptThreshold
  const method = input.method ?? 'revenue_rate'

  const sector =
    HKD_RULES_2026.sectorRates.find((item) => item.key === input.sectorKey) ??
    HKD_RULES_2026.sectorRates[0]

  const vatRate = sector.vatRate
  const pitRate = sector.pitRate

  // NĐ 68/2026 Điều 3 khoản 2, Điều 4 khoản 3:
  // Khi doanh thu > 500tr/năm: GTGT tính trên TOÀN BỘ doanh thu; TNCN tính trên phần vượt 500tr (hoặc 15% × (DT - CP))
  const estimatedVat = isExempt ? 0 : annualRevenue * vatRate
  const pitTaxableRevenue = Math.max(0, annualRevenue - exemptThreshold)

  let estimatedPit = 0
  if (!isExempt) {
    if (method === 'profit_15') {
      const expense = Math.max(0, input.annualExpense ?? 0)
      const profit = Math.max(0, annualRevenue - expense)
      estimatedPit = profit * HKD_RULES_2026.profitTaxMethod.rate
    } else {
      estimatedPit = pitTaxableRevenue * pitRate
    }
  }

  return {
    method,
    annualRevenue,
    exemptThreshold,
    pitTaxableRevenue,
    isExempt,
    vatRate,
    pitRate,
    estimatedVat,
    estimatedPit,
    totalEstimatedTax: estimatedVat + estimatedPit,
    requiresMandatoryEInvoice:
      annualRevenue >= HKD_RULES_2026.eInvoiceMandatoryThreshold.amount,
    verified: sector.verified,
  }
}
