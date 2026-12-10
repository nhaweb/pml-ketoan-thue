import { describe, expect, it } from 'vitest'
import { estimateAccountingFee } from '@/lib/pricing/estimate'

describe('Accounting fee estimator snapshot', () => {
  it('matches baseline fee calculations across sectors', () => {
    expect({
      thuongMai35: estimateAccountingFee('Thương mại', 35),
      dichVu15: estimateAccountingFee('Dịch vụ', 15),
      sanXuat50: estimateAccountingFee('Xây dựng & Sản xuất', 50),
      hkd25: estimateAccountingFee('Hộ kinh doanh', 25),
    }).toMatchInlineSnapshot(`
      {
        "dichVu15": 850000,
        "hkd25": 550000,
        "sanXuat50": 2150000,
        "thuongMai35": 1250000,
      }
    `)
  })
})
