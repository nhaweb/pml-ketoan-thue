import type { Plan } from '@/lib/types'

export const PLANS: Plan[] = [
  {
    key: 'khoi-nghiep',
    name: 'Khởi nghiệp',
    audience: 'Dành cho doanh nghiệp mới & hộ kinh doanh',
    pricePerMonth: 500000,
    billing: 'quarter',
    features: [
      'Kê khai thuế định kỳ',
      'Hạch toán tối đa 20 hóa đơn',
      'Tư vấn nghiệp vụ cơ bản',
      'Báo cáo tình hình tháng/quý',
    ],
  },
  {
    key: 'doanh-nghiep-tieu-chuan',
    name: 'Doanh nghiệp tiêu chuẩn',
    audience: 'Đầy đủ nghiệp vụ cho doanh nghiệp đang tăng trưởng',
    pricePerMonth: 1200000,
    billing: 'quarter',
    popular: true,
    features: [
      'Toàn bộ quyền lợi Khởi nghiệp',
      'Hạch toán chứng từ theo gói',
      'Báo cáo tài chính cuối năm',
      'Chuyên viên phụ trách riêng',
      'Nhắc lịch nghĩa vụ thuế',
    ],
  },
  {
    key: 'ke-toan-truong',
    name: 'Kế toán trưởng',
    audience: 'Giải pháp toàn diện và đồng hành chuyên sâu',
    pricePerMonth: 3500000,
    billing: 'quarter',
    features: [
      'Toàn bộ quyền lợi Tiêu chuẩn',
      'Kê khai BHXH & bảng lương',
      'Tư vấn tối ưu chi phí thuế',
      'Đại diện giải trình theo ủy quyền',
      'Báo cáo quản trị theo yêu cầu',
    ],
  },
]
