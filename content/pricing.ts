export const PRICING_UPDATED_AT = '10/12/2026'

export const ESTIMATOR_BASE_FEES = {
  'Hộ kinh doanh': 450000,
  'Dịch vụ': 850000,
  'Thương mại': 1000000,
  'Xây dựng & Sản xuất': 1600000,
} as const

export const ESTIMATOR_INVOICE_STEP = {
  includedInvoices: 20,
  perExtraInvoice: 18000,
  roundingUnit: 50000,
} as const

export const bookkeepingTiers = [
  {
    id: 'none',
    label: 'Chưa phát sinh',
    invoicesMin: 0,
    invoicesMax: 0,
    price: { dichvu_thuongmai: 500000, xaydung_sanxuat: 800000 },
    verified: false, // TODO(Nhat): xác nhận bảng giá theo chứng từ
  },
  {
    id: '1-10',
    label: '1–10 chứng từ/tháng',
    invoicesMin: 1,
    invoicesMax: 10,
    price: { dichvu_thuongmai: 800000, xaydung_sanxuat: 1200000 },
    verified: false,
  },
  {
    id: '11-30',
    label: '11–30 chứng từ/tháng',
    invoicesMin: 11,
    invoicesMax: 30,
    price: { dichvu_thuongmai: 1200000, xaydung_sanxuat: 1600000 },
    verified: false,
  },
  {
    id: '31-50',
    label: '31–50 chứng từ/tháng',
    invoicesMin: 31,
    invoicesMax: 50,
    price: { dichvu_thuongmai: 1500000, xaydung_sanxuat: 2150000 },
    verified: false,
  },
  {
    id: '51-100',
    label: '51–100 chứng từ/tháng',
    invoicesMin: 51,
    invoicesMax: 100,
    price: { dichvu_thuongmai: 2450000, xaydung_sanxuat: 3050000 },
    verified: false,
  },
  {
    id: 'gt-100',
    label: '>100 chứng từ/tháng',
    invoicesMin: 101,
    invoicesMax: null,
    price: { dichvu_thuongmai: null, xaydung_sanxuat: null },
    verified: false,
  },
] as const

export const surcharges = {
  employees: [
    { label: '5–15 nhân sự', add: 300000, verified: false },
    { label: '16–30 nhân sự', add: 600000, verified: false },
    { label: '>30 nhân sự', add: null as number | null, verified: false },
  ],
  revenueOver30bn: { label: 'Doanh thu >30 tỷ/năm', add: null as number | null, verified: false },
  fdi: { label: 'Doanh nghiệp vốn đầu tư nước ngoài (FDI)', add: null as number | null, verified: false },
}

export const addOns = [
  {
    slug: 'hoa-don-dien-tu' as const,
    title: 'Quản lý hóa đơn điện tử',
    fromPrice: 300000,
    unit: '/tháng',
    verified: false,
  },
  {
    slug: 'bhxh-bang-luong' as const,
    title: 'BHXH & bảng lương',
    fromPrice: 400000,
    unit: '/tháng',
    verified: false, // TODO(Nhat): xác nhận giá BHXH & bảng lương
  },
  {
    slug: 'thanh-lap-chuyen-doi' as const,
    title: 'Thành lập / chuyển đổi doanh nghiệp',
    fromPrice: 1500000,
    unit: '/hồ sơ',
    verified: false,
  },
  {
    slug: 'quyet-toan-hoan-thue' as const,
    title: 'Quyết toán & hoàn thuế',
    fromPrice: 3000000,
    unit: '/kỳ',
    verified: false,
  },
  {
    slug: 'giai-the-tam-ngung' as const,
    title: 'Tạm ngừng / giải thể doanh nghiệp',
    fromPrice: 1200000,
    unit: '/hồ sơ',
    verified: false,
  },
] as const

export const inclusions = [
  'Kê khai thuế GTGT, TNCN, tạm tính TNDN định kỳ đúng hạn',
  'Kiểm tra tính hợp lệ của hóa đơn đầu vào/đầu ra',
  'Hạch toán chứng từ, lập sổ sách kế toán và BCTC năm',
  'Nhắc lịch nghĩa vụ thuế và hỗ trợ giải đáp nghiệp vụ thường xuyên',
]

export const exclusions = [
  'Lệ phí nhà nước, phí chữ ký số, phí phần mềm hóa đơn điện tử bên thứ ba',
  'Rà soát/làm lại sổ sách các năm cũ trước khi ký hợp đồng (báo giá riêng)',
  'Hồ sơ hoàn thuế giá trị gia tăng hoặc thanh tra/kiểm tra thuế chuyên sâu',
]

export const paymentTerms = [
  'Thanh toán theo quý hoặc theo năm (ưu đãi 15% khi thanh toán theo năm).',
  'Mọi chi phí phát sinh ngoài phạm vi hợp đồng đều được thông báo và xác nhận trước.',
]

export const priceNote = 'Giá tham khảo, chưa gồm VAT; báo giá chính thức theo hợp đồng.'

export const planPeriodDiscount = { yearly: 0.15 }
