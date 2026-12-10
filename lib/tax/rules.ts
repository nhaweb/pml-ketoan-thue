export const TAX_RULES_UPDATED_AT = '10/12/2026'

export const PIT_RULES_2026 = {
  personalDeduction: {
    amount: 15_500_000,
    verified: true,
    source: 'Nghị quyết điều chỉnh mức giảm trừ gia cảnh kỳ tính thuế 2026',
  },
  dependentDeduction: {
    amount: 6_200_000,
    verified: true,
    source: 'Nghị quyết điều chỉnh mức giảm trừ gia cảnh kỳ tính thuế 2026',
  },
  healthEduExtraDeduction: {
    enabledByDefault: false,
    maxPerMonth: 0,
    verified: false,
    source: 'Chờ hướng dẫn chi tiết cho khoản giảm trừ y tế/giáo dục (FEATURE_HEALTH_EDU_DEDUCTION)',
  },
  brackets5: {
    verified: false, // Thuế suất 5%-35% theo PRD; ngưỡng bậc chi tiết cần đối chiếu văn bản hướng dẫn chính thức
    source: 'Biểu thuế lũy tiến 5 bậc từ kỳ tính thuế 2026 (5%, 15%, 25%, 30%, 35%)',
    tiers: [
      { upTo: 10_000_000, rate: 0.05, label: 'Đến 10 triệu đồng' },
      { upTo: 30_000_000, rate: 0.15, label: 'Trên 10 đến 30 triệu đồng' },
      { upTo: 60_000_000, rate: 0.25, label: 'Trên 30 đến 60 triệu đồng' },
      { upTo: 100_000_000, rate: 0.30, label: 'Trên 60 đến 100 triệu đồng' },
      { upTo: null as number | null, rate: 0.35, label: 'Trên 100 triệu đồng' },
    ],
  },
} as const

export const CIT_RULES = {
  standardRate: {
    rate: 0.20,
    verified: true,
    source: 'Luật Thuế TNDN — Thuế suất phổ thông 20%',
  },
  quarterlyProvisionalMinRatio: {
    ratio: 0.80,
    verified: true,
    source: 'Nghị định 91/2022/NĐ-CP — Tổng tạm nộp 4 quý tối thiểu 80% số quyết toán',
  },
} as const

export const VAT_RULES = {
  deductionRates: [
    { value: 0.10, label: '10% (phổ thông)', verified: true },
    { value: 0.08, label: '8% (giảm thuế GTGT theo Nghị quyết)', verified: true },
    { value: 0.05, label: '5% (hàng hóa/dịch vụ thiết yếu)', verified: true },
  ],
  directRates: [
    { value: 0.01, label: '1% — Phân phối, cung cấp hàng hóa', verified: true },
    { value: 0.05, label: '5% — Dịch vụ, xây dựng không bao thầu NVL', verified: true },
    { value: 0.03, label: '3% — Sản xuất, vận tải, xây dựng có NVL', verified: true },
    { value: 0.02, label: '2% — Hoạt động kinh doanh khác', verified: true },
  ],
  source: 'Luật Thuế GTGT & Thông tư hướng dẫn hiện hành',
} as const

export const HKD_RULES_2026 = {
  annualExemptThreshold: {
    amount: 500_000_000,
    verified: true,
    source: 'Ngưỡng doanh thu miễn thuế hộ kinh doanh từ 2026 (500 triệu đồng/năm)',
  },
  sectorRates: [
    {
      key: 'phan-phoi-hang-hoa',
      label: 'Phân phối, cung cấp hàng hóa',
      vatRate: 0.01,
      pitRate: 0.005,
      verified: false,
      source: 'Tỷ lệ tham khảo theo nhóm ngành (chờ hướng dẫn áp dụng trên phần vượt ngưỡng)',
    },
    {
      key: 'dich-vu-xay-dung-khong-nvl',
      label: 'Dịch vụ, xây dựng không bao thầu NVL',
      vatRate: 0.05,
      pitRate: 0.02,
      verified: false,
      source: 'Tỷ lệ tham khảo theo nhóm ngành',
    },
    {
      key: 'san-xuat-van-tai-an-uong',
      label: 'Sản xuất, vận tải, ăn uống, xây dựng có NVL',
      vatRate: 0.03,
      pitRate: 0.015,
      verified: false,
      source: 'Tỷ lệ tham khảo theo nhóm ngành',
    },
    {
      key: 'hoat-dong-khac',
      label: 'Hoạt động kinh doanh khác',
      vatRate: 0.02,
      pitRate: 0.01,
      verified: false,
      source: 'Tỷ lệ tham khảo theo nhóm ngành',
    },
  ],
} as const
