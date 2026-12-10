import { ESTIMATOR_BASE_FEES, ESTIMATOR_INVOICE_STEP } from '@/content/pricing'

export const FEE_SECTORS = [
  'Thương mại',
  'Dịch vụ',
  'Xây dựng & Sản xuất',
  'Hộ kinh doanh',
] as const

export type FeeSector = (typeof FEE_SECTORS)[number]

export function estimateAccountingFee(sector: string, invoices: number): number {
  const safeInvoices = Math.max(0, invoices)
  const base =
    ESTIMATOR_BASE_FEES[sector as keyof typeof ESTIMATOR_BASE_FEES] ??
    ESTIMATOR_BASE_FEES['Thương mại']
  const extra =
    Math.max(0, safeInvoices - ESTIMATOR_INVOICE_STEP.includedInvoices) *
    ESTIMATOR_INVOICE_STEP.perExtraInvoice
  return (
    Math.round((base + extra) / ESTIMATOR_INVOICE_STEP.roundingUnit) *
    ESTIMATOR_INVOICE_STEP.roundingUnit
  )
}
