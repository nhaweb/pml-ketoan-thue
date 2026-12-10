import { HKD_RULES_2026 } from './rules'

export interface HkdInput {
  annualRevenue: number
  sectorKey: string
  customVatRate?: number
  customPitRate?: number
}

export interface HkdResult {
  annualRevenue: number
  exemptThreshold: number
  taxableRevenue: number
  isExempt: boolean
  vatRate: number
  pitRate: number
  estimatedVat: number
  estimatedPit: number
  totalEstimatedTax: number
  verified: boolean
}

export function calculateHkd2026(input: HkdInput): HkdResult {
  const annualRevenue = Math.max(0, input.annualRevenue)
  const exemptThreshold = HKD_RULES_2026.annualExemptThreshold.amount
  const isExempt = annualRevenue <= exemptThreshold
  const taxableRevenue = Math.max(0, annualRevenue - exemptThreshold)

  const sector =
    HKD_RULES_2026.sectorRates.find((item) => item.key === input.sectorKey) ??
    HKD_RULES_2026.sectorRates[0]

  const vatRate =
    input.customVatRate !== undefined ? Math.max(0, input.customVatRate) : sector.vatRate
  const pitRate =
    input.customPitRate !== undefined ? Math.max(0, input.customPitRate) : sector.pitRate

  const estimatedVat = isExempt ? 0 : taxableRevenue * vatRate
  const estimatedPit = isExempt ? 0 : taxableRevenue * pitRate

  return {
    annualRevenue,
    exemptThreshold,
    taxableRevenue,
    isExempt,
    vatRate,
    pitRate,
    estimatedVat,
    estimatedPit,
    totalEstimatedTax: estimatedVat + estimatedPit,
    verified: sector.verified,
  }
}
