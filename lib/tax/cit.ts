import { CIT_RULES } from './rules'

export interface CitInput {
  revenue: number
  deductibleExpense: number
  rate?: number
}

export interface CitResult {
  revenue: number
  deductibleExpense: number
  taxableProfit: number
  rate: number
  taxAmount: number
}

export function calculateCit(input: CitInput): CitResult {
  const revenue = Math.max(0, input.revenue)
  const deductibleExpense = Math.max(0, input.deductibleExpense)
  const taxableProfit = Math.max(0, revenue - deductibleExpense)
  const rate = input.rate ?? CIT_RULES.standardRate.rate
  return {
    revenue,
    deductibleExpense,
    taxableProfit,
    rate,
    taxAmount: taxableProfit * rate,
  }
}
