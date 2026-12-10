export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const FAQS: FaqItem[] = [
  {
    id: 'chuyen-doi-hkd',
    question: 'Hộ kinh doanh chuyển đổi lên doanh nghiệp năm 2026–2027 cần chuẩn bị gì?',
    answer:
      'Lộ trình phụ thuộc quy mô, doanh thu (so với ngưỡng 500 triệu đồng/năm từ 2026) và phương pháp kê khai. Chúng tôi sẽ rà soát hồ sơ, tư vấn loại hình và danh sách chứng từ phù hợp trước khi triển khai.',
  },
  {
    id: 'phi-phat-sinh',
    question: 'Có phát sinh chi phí ngoài gói hàng tháng không?',
    answer:
      'Báo giá được thống nhất theo phạm vi công việc, số lượng chứng từ và nghiệp vụ đặc thù. Mọi công việc ngoài phạm vi đều được thông báo và xác nhận trước.',
  },
  {
    id: 'hoa-don-rui-ro',
    question: 'Nếu hóa đơn đầu vào có rủi ro thì xử lý thế nào?',
    answer:
      'Đội ngũ sẽ rà soát thông tin hóa đơn, đối chiếu hồ sơ liên quan và thông báo các điểm cần xác minh. Không tự ý hạch toán chứng từ chưa đủ căn cứ.',
  },
  {
    id: 'gui-chung-tu',
    question: 'Doanh nghiệp cần gửi chứng từ bằng cách nào?',
    answer:
      'Chứng từ có thể gửi qua kênh trực tuyến được thống nhất khi ký hợp đồng. Chuyên viên hướng dẫn cách bàn giao và lịch gửi định kỳ.',
  },
  {
    id: 'giai-trinh-thue',
    question: 'Đại lý thuế có đại diện doanh nghiệp giải trình không?',
    answer:
      'Có thể hỗ trợ làm việc và giải trình theo phạm vi ủy quyền, hợp đồng dịch vụ và quy định pháp luật hiện hành.',
  },
]
