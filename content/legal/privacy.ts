import { site } from '@/content/site'

export const privacyPolicy = {
  effectiveDate: '01/01/2026',
  lastUpdated: '11/12/2026',
  retentionMonths: {
    value: '24 tháng',
    verified: false, // TODO(Nhat): rà soát lại thời hạn lưu trữ theo quy định nội bộ
  },
  sections: [
    {
      title: '1. Đơn vị kiểm soát và xử lý dữ liệu',
      paragraphs: [
        `${site.legalName.value} (địa chỉ: ${site.address.value}) là đơn vị tiếp nhận và xử lý thông tin liên hệ do khách hàng cung cấp trên website ${site.brand}.`,
      ],
    },
    {
      title: '2. Loại dữ liệu được thu thập',
      paragraphs: [
        'Dữ liệu bạn chủ động cung cấp qua biểu mẫu tư vấn: họ và tên, số điện thoại/Zalo, email (nếu có), mã số thuế hoặc tên doanh nghiệp, quy mô chứng từ, khung giờ liên hệ mong muốn và ghi chú.',
        'Dữ liệu kỹ thuật cần thiết để chống gửi lặp tự động và ghi nhớ trạng thái lựa chọn cookie trên trình duyệt của bạn.',
      ],
    },
    {
      title: '3. Mục đích và cơ sở pháp lý xử lý (Luật 91/2025/QH15 & NĐ 356/2025/NĐ-CP)',
      paragraphs: [
        'Việc thu thập và xử lý dữ liệu cá nhân tuân thủ Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP (hiệu lực từ 01/01/2026) trên cơ sở sự đồng ý rõ ràng của bạn tại hộp kiểm xác nhận của biểu mẫu.',
        'Dữ liệu chỉ được dùng để liên hệ tư vấn, lập báo giá phù hợp và thực hiện dịch vụ kế toán thuế khi hai bên ký hợp đồng.',
      ],
    },
    {
      title: '4. Thời hạn lưu trữ & bảo mật thông tin',
      paragraphs: [
        'Thông tin yêu cầu tư vấn được lưu giữ trong thời gian cần thiết để phản hồi hoặc tối đa 24 tháng kể từ lần liên hệ gần nhất nếu hai bên chưa ký hợp đồng dịch vụ.',
        'Hệ thống áp dụng kiểm soát truy cập và không ghi nhận đầy đủ số điện thoại, email hoặc mã số thuế vào nhật ký vận hành ở môi trường production.',
      ],
    },
    {
      title: '5. Chia sẻ dữ liệu & chuyển dữ liệu ra nước ngoài',
      paragraphs: [
        'Chúng tôi không bán hoặc chia sẻ thông tin khách hàng cho bên thứ ba phục vụ mục đích quảng cáo.',
        'Hạ tầng lưu trữ và gửi thông báo phản hồi do các đối tác công nghệ vận hành có thể xử lý dữ liệu trên máy chủ đặt tại nước ngoài theo tiêu chuẩn bảo mật tương ứng.',
      ],
    },
    {
      title: '6. Quyền của chủ thể dữ liệu & cách thực hiện',
      paragraphs: [
        `Bạn có quyền yêu cầu truy cập, chỉnh sửa, xóa dữ liệu, rút lại sự đồng ý hoặc khiếu nại bất kỳ lúc nào qua email ${site.email.value} hoặc hotline ${site.hotline.display}.`,
      ],
    },
    {
      title: '7. Cookie & đo lường truy cập',
      paragraphs: [
        'Website sử dụng bộ nhớ cục bộ của trình duyệt để ghi nhớ lựa chọn đồng ý cookie của bạn. Công cụ phân tích lưu lượng truy cập (nếu được cấu hình) chỉ được kích hoạt sau khi bạn nhấn Đồng ý.',
      ],
    },
  ],
}
