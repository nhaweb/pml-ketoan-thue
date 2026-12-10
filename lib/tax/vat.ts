export interface VatInput {
  method: 'deduction' | 'direct'
  revenue: number
  outputRate: number
  inputVat: number
  directRate: number
}

export interface VatResult {
  method: 'deduction' | 'direct'
  revenue: number
  outputVat: number
  inputVat: number
  taxPayable: number
}

export function calculateVat(input: VatInput): VatResult {
  const revenue = Math.max(0, input.revenue)
  const inputVat = Math.max(0, input.inputVat)
  if (input.method === 'deduction') {
    const outputVat = revenue * input.outputRate
    return {
      method: 'deduction',
      revenue,
      outputVat,
      inputVat,
      taxPayable: Math.max(0, outputVat - inputVat),
    }
  }
  const directVat = revenue * input.directRate
  return {
    method: 'direct',
    revenue,
    outputVat: directVat,
    inputVat: 0,
    taxPayable: directVat,
  }
}
