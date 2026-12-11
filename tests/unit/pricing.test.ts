import { describe, expect, it } from 'vitest'
import { PLANS } from '@/content/plans'
import { bookkeepingTiers } from '@/content/pricing'
import { estimateAccountingFee } from '@/lib/pricing/estimate'

describe('Unified accounting fee estimator & pricing matrix', () => {
  it('matches Khoi nghiep (<=20 invoices = 500k) and Tieu chuan (21-40 = 1.2M)', () => {
    expect(estimateAccountingFee('Thương mại', 20)).toBe(PLANS[0].pricePerMonth)
    expect(estimateAccountingFee('Thương mại', 35)).toBe(PLANS[1].pricePerMonth)
    expect(estimateAccountingFee('Thương mại', 35)).toBe(bookkeepingTiers[2].price.thuongMai)
    expect(estimateAccountingFee('Dịch vụ', 15)).toBe(bookkeepingTiers[1].price.dichVu)
    expect(estimateAccountingFee('Xây dựng & Sản xuất', 50)).toBe(bookkeepingTiers[3].price.xayDungSanXuat)
    expect(estimateAccountingFee('Hộ kinh doanh', 25)).toBe(bookkeepingTiers[2].price.hoKinhDoanh)
  })
})
