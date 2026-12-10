import { site } from '@/content/site'

export const privacyPolicy = {
  effectiveDate: '10/12/2026',
  lastUpdated: '10/12/2026',
  retentionMonths: {
    value: '24 tháng',
    verified: false, // TODO(Nhat): xác nhận thời hạn lưu trữ hồ sơ tư vấn
  },
  sections: [
    {
      title: '1. Đơn vị kiểm soát và xử lý dữ liệu',
      paragraphs: [
        `${site.legalName.value} (MST: ${site.taxCode.value}, địa chỉ: ${site.address.value}) là đơn vị tiếp nhận và xử lý thông tin liên hệ do khách hàng cung cấp trên website ${site.brand}.`,
      ],
    },
    {
      title: '2. Loại dữ liệu được thu thập',
      paragraphs: [
        'Dữ liệu bạn chủ động cung cấp qua biểu mẫu tư vấn: họ và tên, số điện thoại/Zalo, email (nếu có), mã số thuế hoặc tên doanh nghiệp, quy mô chứng từ, khung giờ liên hệ mong muốn và ghi chú.',
        'Dữ liệu kỹ thuật phục vụ vận hành và bảo mật (IP được băm một chiều để giới hạn tần suất gửi, trình duyệt, trạng thái đồng ý cookie nếu bạn chọn).',
      ],
    },
    {
      title: '3. Mục đích và cơ sở pháp lý xử lý (Nghị định 13/2023/NĐ-CP)',
      paragraphs: [
        'Cơ sở xử lý dữ liệu là sự đồng ý rõ ràng của bạn thông qua hộp kiểm xác nhận tại biểu mẫu liên hệ.',
        'Dữ liệu chỉ được dùng để liên hệ tư vấn, lập báo giá phù hợp và thực hiện dịch vụ kế toán thuế khi hai bên ký hợp đồng.',
      ],
    },
    {
      title: '4. Thời hạn lưu trữ & bảo mật nhật ký',
      paragraphs: [
        'Thông tin yêu cầu tư vấn được lưu giữ trong thời gian cần thiết để phản hồi hoặc tối đa 24 tháng (đang chờ xác nhận chính thức từ đơn vị vận hành) nếu chưa phát sinh hợp đồng.',
        'Hệ thống không ghi nhận đầy đủ số điện thoại, email hoặc mã số thuế vào nhật ký vận hành ở môi trường production.',
      ],
    },
    {
      title: '5. Chia sẻ dữ liệu & chuyển dữ liệu ra nước ngoài',
      paragraphs: [
        'Chúng tôi không bán hoặc chia sẻ thông tin khách hàng cho bên thứ ba phục vụ mục đích quảng cáo.',
        'Hạ tầng lưu trữ/vận chuyển thông báo (như Vercel, Resend, Telegram hoặc webhook lưu trữ nội bộ nếu được kích hoạt) có thể xử lý dữ liệu trên máy chủ đặt tại nước ngoài theo tiêu chuẩn bảo mật của nhà cung cấp.',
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
        'Website sử dụng bộ nhớ cục bộ (localStorage) để ghi nhớ lựa chọn đồng ý cookie của bạn. Công cụ phân tích lưu lượng (Google Analytics 4, nếu được cấu hình) chỉ được nạp sau khi bạn nhấn Đồng ý.',
      ],
    },
  ],
}
