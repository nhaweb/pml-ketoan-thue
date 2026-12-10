export interface CommitmentItem {
  key: string
  title: string
  summary: string
  details: string[]
  verified: boolean
}

export const commitments: CommitmentItem[] = [
  {
    key: 'scope',
    title: '1. Phạm vi & trách nhiệm trong hợp đồng',
    summary: 'Quy định rõ đầu việc, kỳ báo cáo và trách nhiệm của từng bên ngay khi ký kết.',
    details: [
      'Liệt kê đầy đủ tờ khai, sổ sách và báo cáo tài chính thuộc phạm vi gói.',
      'Không tự ý thực hiện dịch vụ ngoài gói khi chưa có xác nhận chi phí từ khách hàng.',
    ],
    verified: true,
  },
  {
    key: 'liability',
    title: '2. Xử lý sai sót & cơ chế bồi thường',
    summary: 'Điều khoản cụ thể về trách nhiệm khắc phục và bồi thường được ghi rõ trong hợp đồng dịch vụ.',
    details: [
      'Trường hợp phát sinh sai sót do lỗi hạch toán của đơn vị cung cấp dịch vụ, cơ chế xử lý và bồi thường (nếu có) được quy định cụ thể trong hợp đồng dịch vụ.',
      'Chủ động thông báo sớm khi phát hiện thiếu sót chứng từ từ phía doanh nghiệp để kịp thời bổ sung.',
    ],
    verified: false, // TODO(Nhat): bổ sung chính sách bồi thường cụ thể nếu có
  },
  {
    key: 'privacy',
    title: '3. Bảo mật hồ sơ & phân quyền truy cập',
    summary: 'Kiểm soát chặt chẽ kênh trao đổi chứng từ, tài khoản thuế và dữ liệu tài chính.',
    details: [
      'Chỉ nhân sự phụ trách trực tiếp được cấp quyền tiếp cận chứng từ trong kỳ.',
      'Chứng từ trao đổi qua kênh thống nhất; bàn giao lại toàn bộ sổ sách khi kết thúc hợp đồng.',
    ],
    verified: true,
  },
  {
    key: 'deadline',
    title: '4. Cam kết đúng hạn & lịch nhắc chủ động',
    summary: 'Nhắc lịch bàn giao chứng từ định kỳ trước ngày chốt tờ khai.',
    details: [
      'Nhắc lịch thu thập hóa đơn, sao kê trước kỳ kê khai tháng/quý.',
      'Gửi bản nháp tờ khai để khách hàng kiểm tra trước khi nộp chính thức.',
    ],
    verified: true,
  },
  {
    key: 'representation',
    title: '5. Hỗ trợ giải trình theo ủy quyền',
    summary: 'Đồng hành cùng doanh nghiệp khi cơ quan thuế yêu cầu giải trình số liệu thuộc phạm vi thực hiện.',
    details: [
      'Chuẩn bị bảng kê, hồ sơ đối chiếu và giải trình theo giấy ủy quyền hợp lệ.',
    ],
    verified: true,
  },
  {
    key: 'workflow',
    title: '6. Quy trình phối hợp 4 bước minh bạch',
    summary: 'Chuẩn hóa từ khảo sát ban đầu đến quyết toán cuối năm.',
    details: [
      'Tiếp nhận & khảo sát → Ký hợp đồng & bàn giao → Hạch toán & kê khai → Báo cáo & quyết toán.',
    ],
    verified: true,
  },
]

export const workflowSteps = [
  ['01', 'Tiếp nhận & khảo sát', 'Tìm hiểu mô hình, quy mô và nhu cầu thực tế.'],
  ['02', 'Ký hợp đồng & bàn giao', 'Thống nhất phạm vi dịch vụ, thiết lập quy trình chứng từ online.'],
  ['03', 'Hạch toán & kê khai', 'Thực hiện nghiệp vụ định kỳ, cập nhật tiến độ minh bạch.'],
  ['04', 'Báo cáo & quyết toán', 'Lập BCTC, bàn giao hồ sơ và hỗ trợ quyết toán cuối năm.'],
] as const
