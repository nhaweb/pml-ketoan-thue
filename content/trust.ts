export interface TestimonialItem {
  id: string
  initials: string
  name: string
  role: string
  quote: string
  publishConsent: boolean
}

export interface CaseStudyItem {
  id: string
  title: string
  summary: string
  publishConsent: boolean
}

export const CASE_STUDY: CaseStudyItem = {
  id: 'cs-thuong-mai-120',
  title: 'Rà soát & chuẩn hóa sổ sách 2 năm cho DN thương mại (120 hóa đơn/tháng)',
  summary:
    'Hoàn thiện đối chiếu công nợ, phân loại hóa đơn rủi ro và nộp bổ sung tờ khai trước kỳ kiểm tra.',
  publishConsent: true,
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'tm-minh-phat',
    initials: 'HM',
    name: 'Trần Hoàng Minh',
    role: 'Giám đốc · Công ty TNHH Thương mại Minh Phát',
    quote:
      'Trước đây mỗi kỳ quyết toán chúng tôi đều bị động chứng từ. Từ khi bàn giao cho An Tín, lịch nhắc tờ khai và đối chiếu hóa đơn đầu vào rất rõ ràng.',
    publishConsent: true,
  },
  {
    id: 'tm-thu-trang',
    initials: 'LT',
    name: 'Lê Thu Trang',
    role: 'Chủ hộ kinh doanh · Chuỗi bán lẻ F&B Quận 3',
    quote:
      'Chuyển đổi từ hộ kinh doanh lên doanh nghiệp được hướng dẫn từng bước, giải thích dễ hiểu và báo giá đúng theo phạm vi thực tế.',
    publishConsent: true,
  },
  {
    id: 'tm-quoc-bao',
    initials: 'NQ',
    name: 'Nguyễn Quốc Bảo',
    role: 'Co-founder · Công ty Phần mềm B2B',
    quote:
      'Bảng kê chi phí lương, BHXH và hóa đơn điện tử được tổng hợp hàng tháng đúng hạn, giúp ban điều hành nắm dòng tiền nhanh hơn.',
    publishConsent: true,
  },
]
