export interface Article {
  slug: string
  title: string
  excerpt: string
  publishedAt: string
  category: string
  readTime: string
  sections: { heading: string; paragraphs: string[] }[]
}

export const ARTICLES: Article[] = [
  {
    slug: 'diem-moi-thue-tncn-2026-giam-tru-15-5-trieu',
    title: 'Thuế TNCN từ kỳ tính thuế 2026: Mức giảm trừ 15,5 triệu và biểu 5 bậc',
    excerpt:
      'Tổng hợp các thay đổi trọng tâm về mức giảm trừ gia cảnh bản thân 15,5 triệu đồng, người phụ thuộc 6,2 triệu đồng và biểu lũy tiến 5 bậc.',
    publishedAt: '10/12/2026',
    category: 'Thuế TNCN',
    readTime: '4 phút đọc',
    sections: [
      {
        heading: '1. Mức giảm trừ gia cảnh mới từ 2026',
        paragraphs: [
          'Từ kỳ tính thuế 2026, mức giảm trừ cho bản thân người nộp thuế tăng từ 11 triệu lên 15,5 triệu đồng/tháng; mức giảm trừ cho mỗi người phụ thuộc tăng từ 4,4 triệu lên 6,2 triệu đồng/tháng.',
          'Doanh nghiệp chi trả thu nhập cần rà soát lại danh sách đăng ký người phụ thuộc và phần mềm tính lương để khấu trừ đúng ngay từ kỳ đầu năm.',
        ],
      },
      {
        heading: '2. Biểu thuế lũy tiến rút gọn còn 5 bậc',
        paragraphs: [
          'Theo Điều 9 Luật Thuế TNCN 109/2025/QH15, biểu thuế 5 bậc từ kỳ tính thuế 2026 gồm: 5% (đến 10 triệu), 10% (trên 10–30 triệu), 20% (trên 30–60 triệu), 30% (trên 60–100 triệu) và 35% (trên 100 triệu đồng/tháng).',
          'Bạn có thể thử ước tính nhanh mức thuế tạm tính bằng công cụ Tính nhanh thuế TNCN trên trang chủ PML Tax.',
        ],
      },
      {
        heading: '3. Căn cứ & rà soát nội dung',
        paragraphs: [
          'Biên soạn bởi Ban Nghiệp vụ Thuế PML Tax · Rà soát lần cuối: 11/12/2026. Căn cứ: Luật Thuế TNCN 109/2025/QH15 Điều 9 và Điều 10.',
        ],
      },
    ],
  },
  {
    slug: 'ho-kinh-doanh-sau-bo-thue-khoan-2026',
    title: 'Hộ kinh doanh sau khi bỏ thuế khoán: Chuẩn bị gì cho ngưỡng 500 triệu/năm?',
    excerpt:
      'Hướng dẫn hộ kinh doanh rà soát doanh thu thực tế, chứng từ đầu vào và cân nhắc lộ trình chuyển đổi lên doanh nghiệp.',
    publishedAt: '08/12/2026',
    category: 'Hộ kinh doanh',
    readTime: '5 phút đọc',
    sections: [
      {
        heading: '1. Ngưỡng doanh thu miễn thuế 500 triệu đồng/năm',
        paragraphs: [
          'Hộ kinh doanh có tổng doanh thu từ 500 triệu đồng/năm trở xuống thuộc diện miễn thuế GTGT/TNCN theo ngưỡng quy định từ 2026.',
          'Tuy nhiên, việc lưu giữ sổ sách theo dõi doanh thu và hóa đơn điện tử khởi tạo từ máy tính tiền (nếu thuộc đối tượng áp dụng) vẫn là yếu tố bắt buộc để chứng minh tính minh bạch.',
        ],
      },
      {
        heading: '2. Khi nào nên chuyển đổi lên doanh nghiệp?',
        paragraphs: [
          'Nếu hộ kinh doanh có doanh thu vượt ngưỡng, cần xuất hóa đơn GTGT khấu trừ cho đối tác B2B hoặc mở rộng nhiều chi nhánh, việc chuyển đổi lên công ty TNHH sẽ giúp tối ưu chi phí được trừ và trách nhiệm pháp lý.',
        ],
      },
    ],
  },
  {
    slug: 'checklist-hoa-don-dau-vao-tranh-rui-ro',
    title: 'Checklist 5 bước kiểm tra hóa đơn đầu vào trước khi kê khai thuế',
    excerpt:
      'Cách kế toán doanh nghiệp kiểm tra trạng thái mã số thuế nhà cung cấp, chứng từ thanh toán và hợp đồng đi kèm.',
    publishedAt: '02/12/2026',
    category: 'Hóa đơn & Sổ sách',
    readTime: '3 phút đọc',
    sections: [
      {
        heading: '1. Kiểm tra tính hợp pháp của file XML hóa đơn điện tử',
        paragraphs: [
          'Luôn lưu trữ cả file XML và PDF của hóa đơn điện tử; kiểm tra chữ ký số của bên bán và thông tin tên, địa chỉ, mã số thuế của bên mua.',
        ],
      },
      {
        heading: '2. Đối chiếu chứng từ thanh toán không dùng tiền mặt',
        paragraphs: [
          'Đối với hóa đơn đủ điều kiện khấu trừ, chứng từ chuyển khoản ngân hàng đúng tài khoản doanh nghiệp là điều kiện tiên quyết để tránh bị loại chi phí khi quyết toán.',
        ],
      },
      {
        heading: '3. Đối chiếu thông tin hàng hóa, dịch vụ với hoạt động kinh doanh',
        paragraphs: [
          'Nội dung tên hàng hóa, dịch vụ, đơn vị tính và số lượng trên hóa đơn phải khớp với hợp đồng kinh tế, phiếu xuất kho hoặc biên bản nghiệm thu bàn giao.',
        ],
      },
      {
        heading: '4. Kiểm tra trạng thái hoạt động của nhà cung cấp',
        paragraphs: [
          'Tra cứu tình trạng mã số thuế người bán trên Cổng thông tin thuế trước khi kê khai khấu trừ để tránh rủi ro hóa đơn từ doanh nghiệp bỏ địa chỉ kinh doanh.',
        ],
      },
      {
        heading: '5. Kê khai và lưu trữ đồng bộ theo kỳ',
        paragraphs: [
          'Lưu trữ tập trung hóa đơn điện tử cùng chứng từ thanh toán theo từng tháng/quý để sẵn sàng đối chiếu khi quyết toán năm hoặc giải trình.',
        ],
      },
    ],
  },
]

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug)
}
