import { PIT_RULES_2026 } from './rules'

export interface PitInput {
  grossIncome: number
  mandatoryInsurance: number
  dependents: number
  extraHealthEduDeduction?: number
}

export interface PitBracketBreakdown {
  label: string
  rate: number
  taxableSlice: number
  taxAmount: number
}

export interface PitResult {
  grossIncome: number
  personalDeduction: number
  dependentDeduction: number
  mandatoryInsurance: number
  extraDeduction: number
  taxableIncome: number
  totalTax: number
  netIncome: number
  breakdown: PitBracketBreakdown[]
}

export function calculatePit2026(input: PitInput): PitResult {
  const grossIncome = Math.max(0, input.grossIncome)
  const mandatoryInsurance = Math.max(0, input.mandatoryInsurance)
  const dependents = Math.max(0, Math.floor(input.dependents))
  const extraDeduction = Math.max(0, input.extraHealthEduDeduction ?? 0)

  const personalDeduction = PIT_RULES_2026.personalDeduction.amount
  const dependentDeduction = dependents * PIT_RULES_2026.dependentDeduction.amount

  const taxableIncome = Math.max(
    0,
    grossIncome - mandatoryInsurance - personalDeduction - dependentDeduction - extraDeduction,
  )

  let remaining = taxableIncome
  let prevCap = 0
  let totalTax = 0
  const breakdown: PitBracketBreakdown[] = []

  for (const tier of PIT_RULES_2026.brackets5.tiers) {
    if (remaining <= 0) break
    const span = tier.upTo === null ? remaining : Math.max(0, tier.upTo - prevCap)
    const taxableSlice = Math.min(remaining, span)
    const taxAmount = taxableSlice * tier.rate
    totalTax += taxAmount
    breakdown.push({
      label: tier.label,
      rate: tier.rate,
      taxableSlice,
      taxAmount,
    })
    remaining -= taxableSlice
    if (tier.upTo !== null) prevCap = tier.upTo
  }

  return {
    grossIncome,
    personalDeduction,
    dependentDeduction,
    mandatoryInsurance,
    extraDeduction,
    taxableIncome,
    totalTax,
    netIncome: Math.max(0, grossIncome - mandatoryInsurance - totalTax),
    breakdown,
  }
}
