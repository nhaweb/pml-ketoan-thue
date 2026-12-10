export interface ProofTestimonial {
  id: string
  initials: string
  name: string
  role: string
  quote: string
  verified: boolean
  isIllustrative?: boolean
}

export interface ProofCaseStudy {
  id: string
  title: string
  summary: string
  verified: boolean
  isIllustrative?: boolean
}

export const proofData = {
  caseStudy: {
    id: 'cs-thuong-mai-illustrative',
    title: 'Rà soát & chuẩn hóa sổ sách nhiều kỳ cho doanh nghiệp thương mại',
    summary:
      'Ví dụ minh họa quy trình đối chiếu công nợ, phân loại hóa đơn rủi ro và hoàn thiện tờ khai trước kỳ kiểm tra.',
    verified: false, // TODO(Nhat): thay bằng case study thật và đặt verified: true
    isIllustrative: true,
  } as ProofCaseStudy,

  testimonials: [
    {
      id: 'tm-minh-phat',
      initials: 'HM',
      name: 'Khách hàng lĩnh vực Thương mại (Minh họa)',
      role: 'Giám đốc · Doanh nghiệp SME tại TP.HCM',
      quote:
        'Lịch nhắc tờ khai và đối chiếu hóa đơn đầu vào rõ ràng giúp doanh nghiệp chủ động hơn trước mỗi kỳ quyết toán.',
      verified: false, // TODO(Nhat): thay bằng nhận xét khách hàng thật có xác nhận
      isIllustrative: true,
    },
    {
      id: 'tm-thu-trang',
      initials: 'LT',
      name: 'Khách hàng Hộ kinh doanh (Minh họa)',
      role: 'Chủ hộ kinh doanh · Ngành bán lẻ',
      quote:
        'Được hướng dẫn lộ trình chuyển đổi hộ kinh doanh lên doanh nghiệp từng bước, dễ hiểu và rõ phạm vi chi phí.',
      verified: false,
      isIllustrative: true,
    },
  ] as ProofTestimonial[],

  clientLogos: [] as { name: string; logoUrl: string; verified: boolean }[],
}
