import { bookkeepingTiers, PRICING_SECTORS, type PricingSectorKey } from '@/content/pricing'

export const FEE_SECTORS = PRICING_SECTORS.map((s) => s.label)

export function resolveSectorKey(sectorLabel: string): PricingSectorKey {
  return PRICING_SECTORS.find((s) => s.label === sectorLabel)?.key ?? 'thuongMai'
}

export function estimateAccountingFee(sector: string, invoices: number): number {
  const safeInvoices = Math.max(0, Math.floor(invoices))
  const sectorKey = resolveSectorKey(sector)
  const tier = bookkeepingTiers.find(
    (t) =>
      safeInvoices >= t.invoicesMin &&
      (t.invoicesMax === null || safeInvoices <= t.invoicesMax),
  )
  const tierPrice = tier?.price[sectorKey]
  if (tierPrice !== undefined && tierPrice !== null) {
    return tierPrice
  }
  return 3500000
}
