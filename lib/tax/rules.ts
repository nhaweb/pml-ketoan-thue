export const TAX_RULES_UPDATED_AT = '11/12/2026'

export const PIT_RULES_2026 = {
  personalDeduction: {
    amount: 15_500_000,
    verified: true,
    source: 'Luật Thuế TNCN 109/2025/QH15 Điều 10 (kỳ tính thuế 2026)',
  },
  dependentDeduction: {
    amount: 6_200_000,
    verified: true,
    source: 'Luật Thuế TNCN 109/2025/QH15 Điều 10 (kỳ tính thuế 2026)',
  },
  healthEduExtraDeduction: {
    enabledByDefault: false,
    maxPerMonth: 0,
    verified: false,
    source: 'Chờ văn bản hướng dẫn chi tiết cho khoản giảm trừ y tế/giáo dục',
  },
  brackets5: {
    verified: true,
    source: 'Luật Thuế TNCN 109/2025/QH15 Điều 9 (biểu lũy tiến 5 bậc: 5%, 10%, 20%, 30%, 35%)',
    tiers: [
      { upTo: 10_000_000, rate: 0.05, label: 'Đến 10 triệu đồng' },
      { upTo: 30_000_000, rate: 0.10, label: 'Trên 10 đến 30 triệu đồng' },
      { upTo: 60_000_000, rate: 0.20, label: 'Trên 30 đến 60 triệu đồng' },
      { upTo: 100_000_000, rate: 0.30, label: 'Trên 60 đến 100 triệu đồng' },
      { upTo: null as number | null, rate: 0.35, label: 'Trên 100 triệu đồng' },
    ],
  },
} as const

export const CIT_RULES = {
  standardRate: {
    rate: 0.20,
    verified: true,
    source: 'Luật Thuế TNDN 67/2025/QH15 Điều 10 (hiệu lực từ 01/10/2025) & NĐ 320/2025/NĐ-CP Điều 11',
  },
  rates: [
    { value: 0.15, label: '15% — Doanh thu năm trước ≤ 3 tỷ đồng', verified: true },
    { value: 0.17, label: '17% — Doanh thu năm trước > 3 đến 50 tỷ đồng', verified: true },
    { value: 0.20, label: '20% — Doanh thu năm trước > 50 tỷ đồng (phổ thông)', verified: true },
  ],
  quarterlyProvisionalMinRatio: {
    ratio: 0.80,
    verified: true,
    source: 'Nghị định 252/2026/NĐ-CP Điều 24 — Tổng tạm nộp 4 quý tối thiểu 80% số quyết toán',
  },
} as const

export const VAT_RULES = {
  deductionRates: [
    { value: 0.10, label: '10% (phổ thông)', verified: true },
    { value: 0.08, label: '8% (giảm thuế đến hết 31/12/2026 theo NQ 204/2025/QH15)', verified: true },
    { value: 0.05, label: '5% (hàng hóa/dịch vụ thiết yếu)', verified: true },
  ],
  directRates: [
    { value: 0.01, label: '1% — Phân phối, cung cấp hàng hóa', verified: true },
    { value: 0.05, label: '5% — Dịch vụ, xây dựng không bao thầu NVL', verified: true },
    { value: 0.03, label: '3% — Sản xuất, vận tải, xây dựng có NVL', verified: true },
    { value: 0.02, label: '2% — Hoạt động kinh doanh khác', verified: true },
  ],
  source: 'Luật Thuế GTGT & Nghị quyết 204/2025/QH15 (mức 8% áp dụng đến hết 31/12/2026)',
} as const

export const HKD_RULES_2026 = {
  annualExemptThreshold: {
    amount: 500_000_000,
    effectiveDate: '01/01/2026',
    verified: true,
    source: 'Luật Thuế TNCN 109/2025/QH15 Điều 29 khoản 2 & NĐ 68/2026/NĐ-CP Điều 3–4 (áp dụng từ kỳ tính thuế 2026)',
  },
  profitTaxMethod: {
    rate: 0.15,
    verified: true,
    source: 'NĐ 68/2026/NĐ-CP — Phương pháp 15% × (Doanh thu − Chi phí hợp lệ)',
  },
  eInvoiceMandatoryThreshold: {
    amount: 1_000_000_000,
    verified: true,
    source: 'NĐ 68/2026/NĐ-CP Điều 8 khoản 5 (doanh thu ≥ 1 tỷ/năm bắt buộc HĐĐT từ máy tính tiền)',
  },
  sectorRates: [
    {
      key: 'phan-phoi-hang-hoa',
      label: 'Phân phối, cung cấp hàng hóa',
      vatRate: 0.01,
      pitRate: 0.005,
      verified: true,
      source: 'NĐ 68/2026/NĐ-CP',
    },
    {
      key: 'dich-vu-xay-dung-khong-nvl',
      label: 'Dịch vụ, xây dựng không bao thầu NVL',
      vatRate: 0.05,
      pitRate: 0.02,
      verified: true,
      source: 'NĐ 68/2026/NĐ-CP',
    },
    {
      key: 'san-xuat-van-tai-an-uong',
      label: 'Sản xuất, vận tải, ăn uống, xây dựng có NVL',
      vatRate: 0.03,
      pitRate: 0.015,
      verified: true,
      source: 'NĐ 68/2026/NĐ-CP',
    },
    {
      key: 'cho-thue-tai-san-bds',
      label: 'Cho thuê tài sản, bất động sản',
      vatRate: 0.05,
      pitRate: 0.05,
      verified: true,
      source: 'NĐ 68/2026/NĐ-CP',
    },
    {
      key: 'dai-ly-bao-hiem-xo-so',
      label: 'Đại lý bảo hiểm, xổ số, bán hàng đa cấp',
      vatRate: 0,
      pitRate: 0.05,
      verified: true,
      source: 'NĐ 68/2026/NĐ-CP',
    },
    {
      key: 'hoat-dong-khac',
      label: 'Hoạt động kinh doanh khác',
      vatRate: 0.02,
      pitRate: 0.01,
      verified: true,
      source: 'NĐ 68/2026/NĐ-CP',
    },
  ],
} as const
