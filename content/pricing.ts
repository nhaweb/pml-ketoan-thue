export const PRICING_UPDATED_AT = '11/12/2026'

export type PricingSectorKey =
  | 'hoKinhDoanh'
  | 'dichVu'
  | 'thuongMai'
  | 'xayDungSanXuat'

export const PRICING_SECTORS: { key: PricingSectorKey; label: string }[] = [
  { key: 'thuongMai', label: 'Thương mại' },
  { key: 'dichVu', label: 'Dịch vụ' },
  { key: 'xayDungSanXuat', label: 'Xây dựng & Sản xuất' },
  { key: 'hoKinhDoanh', label: 'Hộ kinh doanh' },
]

export const bookkeepingTiers = [
  {
    id: 'none',
    label: 'Chưa phát sinh (0 hóa đơn)',
    invoicesMin: 0,
    invoicesMax: 0,
    price: {
      hoKinhDoanh: 450000,
      dichVu: 500000,
      thuongMai: 500000,
      xayDungSanXuat: 800000,
    },
    verified: false, // TODO(Nhat): xác nhận bảng giá theo chứng từ
  },
  {
    id: '1-20',
    label: '1–20 hóa đơn/tháng',
    invoicesMin: 1,
    invoicesMax: 20,
    price: {
      hoKinhDoanh: 450000,
      dichVu: 500000,
      thuongMai: 500000,
      xayDungSanXuat: 1000000,
    },
    verified: false,
  },
  {
    id: '21-40',
    label: '21–40 hóa đơn/tháng',
    invoicesMin: 21,
    invoicesMax: 40,
    price: {
      hoKinhDoanh: 700000,
      dichVu: 1000000,
      thuongMai: 1200000,
      xayDungSanXuat: 1600000,
    },
    verified: false,
  },
  {
    id: '41-70',
    label: '41–70 hóa đơn/tháng',
    invoicesMin: 41,
    invoicesMax: 70,
    price: {
      hoKinhDoanh: 1000000,
      dichVu: 1400000,
      thuongMai: 1650000,
      xayDungSanXuat: 2200000,
    },
    verified: false,
  },
  {
    id: '71-120',
    label: '71–120 hóa đơn/tháng',
    invoicesMin: 71,
    invoicesMax: 120,
    price: {
      hoKinhDoanh: 1400000,
      dichVu: 2000000,
      thuongMai: 2400000,
      xayDungSanXuat: 3000000,
    },
    verified: false,
  },
  {
    id: 'gt-120',
    label: '>120 hóa đơn/tháng',
    invoicesMin: 121,
    invoicesMax: null,
    price: {
      hoKinhDoanh: null,
      dichVu: null,
      thuongMai: null,
      xayDungSanXuat: null,
    },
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
