import { addOns } from '@/content/pricing'
import type { Service } from '@/lib/types'

const bhxhAddon = addOns.find((a) => a.slug === 'bhxh-bang-luong')

export const SERVICES: Service[] = [
  {
    slug: 'ke-toan-tron-goi',
    group: 'dinh-ky',
    title: 'Kế toán thuế trọn gói',
    summary: 'Hạch toán chứng từ, kê khai thuế định kỳ và cập nhật tình hình kinh doanh minh bạch.',
    audience: [
      'Doanh nghiệp mới thành lập chưa có kế toán nội bộ',
      'Doanh nghiệp SME muốn kiểm soát chi phí và tuân thủ đúng hạn',
    ],
    deliverables: [
      'Rà soát hóa đơn đầu vào/đầu ra và chứng từ ngân hàng hàng tháng',
      'Lập và nộp tờ khai thuế GTGT, TNCN, tạm tính TNDN đúng hạn',
      'Lập sổ sách kế toán và báo cáo tài chính cuối năm',
      'Báo cáo tổng hợp số liệu thuế định kỳ gửi ban điều hành',
    ],
    requiredDocs: [
      'Chữ ký số (token) đang còn hiệu lực',
      'Tài khoản trang Thuế điện tử & Hóa đơn điện tử',
      'Sao kê tài khoản ngân hàng công ty hàng tháng/quý',
      'Hợp đồng kinh tế, hóa đơn đầu vào/đầu ra phát sinh',
    ],
    steps: [
      'Khảo sát mô hình & ước lượng số lượng chứng từ',
      'Ký hợp đồng dịch vụ với phạm vi công việc rõ ràng',
      'Tiếp nhận chứng từ online định kỳ & đối chiếu rủi ro',
      'Nộp tờ khai, gửi biên nhận và báo cáo định kỳ',
    ],
    fromPrice: 500000,
    priceLabel: 'Từ 500.000đ/tháng',
    relatedFaq: ['phi-phat-sinh', 'hoa-don-rui-ro', 'gui-chung-tu'],
  },
  {
    slug: 'thanh-lap-chuyen-doi',
    group: 'khoi-su',
    title: 'Thành lập & chuyển đổi doanh nghiệp',
    summary: 'Tư vấn loại hình, lộ trình chuyển đổi hộ kinh doanh và hoàn thiện thủ tục thuế ban đầu.',
    audience: [
      'Cá nhân khởi sự kinh doanh cần thành lập công ty TNHH/Cổ phần',
      'Hộ kinh doanh chuyển đổi lên doanh nghiệp sau khi bỏ thuế khoán',
    ],
    deliverables: [
      'Tư vấn chọn loại hình, vốn điều lệ, mã ngành nghề phù hợp',
      'Soạn thảo và nộp hồ sơ đăng ký kinh doanh, con dấu',
      'Đăng ký khai thuế ban đầu, hóa đơn điện tử và tài khoản ngân hàng',
    ],
    requiredDocs: [
      'CCCD gắn chip của người đại diện & các thành viên góp vốn',
      'Thông tin tên doanh nghiệp dự kiến, địa chỉ trụ sở, ngành nghề',
      'Giấy chứng nhận đăng ký hộ kinh doanh (nếu chuyển đổi)',
    ],
    steps: [
      'Tư vấn mô hình & kiểm tra tên doanh nghiệp, ngành nghề',
      'Ký hồ sơ và nộp Sở KH&ĐT',
      'Nhận GPKD, khắc dấu và kích hoạt hồ sơ thuế ban đầu',
      'Bàn giao bộ hồ sơ hoàn chỉnh và hướng dẫn xuất hóa đơn',
    ],
    fromPrice: 1500000,
    priceLabel: 'Từ 1.500.000đ',
    relatedFaq: ['chuyen-doi-hkd', 'phi-phat-sinh'],
  },
  {
    slug: 'quyet-toan-hoan-thue',
    group: 'quyet-toan',
    title: 'Quyết toán, rà soát sổ sách & hoàn thuế',
    summary: 'Kiểm tra đối chiếu sổ sách nhiều kỳ, lập BCTC năm và hỗ trợ giải trình theo ủy quyền.',
    audience: [
      'Doanh nghiệp cần rà soát sổ sách trước thanh tra/kiểm tra thuế',
      'Doanh nghiệp xuất khẩu hoặc có dự án đầu tư đủ điều kiện hoàn thuế',
    ],
    deliverables: [
      'Báo cáo rà soát các điểm rủi ro hóa đơn, công nợ, chi phí không hợp lệ',
      'Hoàn thiện sổ sách kế toán, lập BCTC và tờ khai quyết toán bổ sung',
      'Chuẩn bị hồ sơ giải trình và đồng hành theo phạm vi ủy quyền',
    ],
    requiredDocs: [
      'Bộ sổ sách kế toán, BCTC các năm cần rà soát',
      'Tờ khai thuế đã nộp, dữ liệu phần mềm kế toán (nếu có)',
      'Hồ sơ chứng từ gốc, hợp đồng và chứng từ thanh toán không dùng tiền mặt',
    ],
    steps: [
      'Tiếp nhận dữ liệu và đánh giá sơ bộ hiện trạng sổ sách',
      'Báo giá chi tiết theo khối lượng kỳ rà soát',
      'Thực hiện đối chiếu, lập bảng tổng hợp điều chỉnh',
      'Bàn giao sổ sách hoàn chỉnh và hỗ trợ giải trình',
    ],
    fromPrice: 3000000,
    priceLabel: 'Từ 3.000.000đ',
    relatedFaq: ['giai-trinh-thue', 'hoa-don-rui-ro'],
  },
  {
    slug: 'hoa-don-dien-tu',
    group: 'dinh-ky',
    title: 'Quản lý hóa đơn điện tử & đối chiếu đầu vào',
    summary: 'Thiết lập quy trình phát hành, kiểm tra tính hợp lệ hóa đơn đầu vào và xử lý sai sót.',
    audience: [
      'Doanh nghiệp và hộ kinh doanh có tần suất xuất hóa đơn cao',
      'Đơn vị cần kiểm tra tình trạng hoạt động của nhà cung cấp',
    ],
    deliverables: [
      'Hướng dẫn đăng ký sử dụng/thay đổi thông tin hóa đơn điện tử',
      'Kiểm tra định kỳ hóa đơn đầu vào theo danh sách cảnh báo rủi ro',
      'Hỗ trợ lập biên bản và hóa đơn điều chỉnh/thay thế khi có sai sót',
    ],
    requiredDocs: [
      'Tài khoản quản trị phần mềm hóa đơn điện tử',
      'Thông tin hàng hóa/dịch vụ và đơn giá xuất hóa đơn',
    ],
    steps: [
      'Kiểm tra cấu hình phần mềm hóa đơn điện tử hiện tại',
      'Thiết lập quy trình duyệt và đối chiếu hóa đơn',
      'Theo dõi định kỳ và cảnh báo hóa đơn bất thường',
    ],
    fromPrice: 300000,
    priceLabel: 'Từ 300.000đ/tháng',
    relatedFaq: ['hoa-don-rui-ro', 'gui-chung-tu'],
  },
  {
    slug: 'giai-the-tam-ngung',
    group: 'khoi-su',
    title: 'Tạm ngừng kinh doanh & giải thể',
    summary: 'Thủ tục thông báo tạm ngừng hoặc đóng mã số thuế đúng trình tự, tránh phạt chậm nộp.',
    audience: [
      'Doanh nghiệp cần tạm ngưng hoạt động có thời hạn',
      'Doanh nghiệp chấm dứt hoạt động cần khóa mã số thuế',
    ],
    deliverables: [
      'Rà soát nghĩa vụ tờ khai còn thiếu trước khi tạm ngừng/giải thể',
      'Nộp hồ sơ tại Sở KH&ĐT và cơ quan thuế quản lý',
      'Theo dõi xác nhận hoàn thành nghĩa vụ thuế khi giải thể',
    ],
    requiredDocs: [
      'Giấy chứng nhận đăng ký doanh nghiệp & con dấu',
      'Quyết định/Biên bản họp về việc tạm ngừng hoặc giải thể',
      'Chữ ký số để nộp tờ khai chốt kỳ',
    ],
    steps: [
      'Kiểm tra tình trạng tờ khai và nợ thuế hiện tại',
      'Hoàn tất các tờ khai đến thời điểm tạm ngừng/giải thể',
      'Nộp hồ sơ đăng ký kinh doanh và nhận kết quả',
    ],
    fromPrice: 1200000,
    priceLabel: 'Từ 1.200.000đ',
    relatedFaq: ['phi-phat-sinh', 'giai-trinh-thue'],
  },
  {
    slug: 'bhxh-bang-luong',
    group: 'dinh-ky',
    title: 'BHXH & tính lương định kỳ',
    summary: 'Nghiệp vụ báo tăng/giảm lao động, tính lương và đối chiếu thuế TNCN hàng tháng.',
    audience: [
      'Doanh nghiệp có từ 3–100 nhân sự cần chuẩn hóa hồ sơ lao động',
      'Doanh nghiệp muốn đồng bộ chi phí lương với hạch toán thuế',
    ],
    deliverables: [
      'Lập bảng lương, tính BHXH và khấu trừ thuế TNCN hàng tháng',
      'Thực hiện hồ sơ báo tăng/giảm, chế độ thai sản/ốm đau',
      'Tổng hợp dữ liệu quyết toán thuế TNCN cuối năm',
    ],
    requiredDocs: [
      'Danh sách nhân sự, hợp đồng lao động, mã số thuế cá nhân',
      'Hồ sơ đăng ký người phụ thuộc (nếu có)',
      'Bảng chấm công, thưởng/phụ cấp hàng tháng',
    ],
    steps: [
      'Chuẩn hóa hồ sơ nhân sự và mã số thuế cá nhân',
      'Tiếp nhận dữ liệu chấm công hàng tháng',
      'Xuất bảng lương, phiếu lương và nộp hồ sơ BHXH',
    ],
    fromPrice: bhxhAddon?.fromPrice ?? null,
    priceLabel: bhxhAddon?.fromPrice
      ? `Từ ${new Intl.NumberFormat('vi-VN').format(bhxhAddon.fromPrice)}đ${bhxhAddon.unit}`
      : 'Liên hệ báo giá',
    relatedFaq: ['phi-phat-sinh', 'gui-chung-tu'],
  },
  {
    slug: 'thay-doi-giay-phep',
    group: 'khoi-su',
    title: 'Thay đổi giấy phép kinh doanh',
    summary: 'Điều chỉnh trụ sở, vốn điều lệ, ngành nghề hoặc người đại diện theo pháp luật.',
    audience: ['Doanh nghiệp cần cập nhật thông tin đăng ký kinh doanh và hồ sơ thuế liên quan'],
    deliverables: [
      'Soạn thảo hồ sơ thay đổi nội dung đăng ký doanh nghiệp',
      'Nộp Sở KH&ĐT và cập nhật thông tin với cơ quan thuế quản lý',
    ],
    requiredDocs: ['GPKD hiện tại', 'Thông tin nội dung cần thay đổi', 'CCCD người đại diện'],
    steps: ['Kiểm tra điều kiện thay đổi', 'Ký & nộp hồ sơ', 'Nhận GPKD mới & cập nhật thuế'],
    fromPrice: 800000,
    priceLabel: 'Từ 800.000đ',
    relatedFaq: ['phi-phat-sinh'],
  },
  {
    slug: 'quyet-toan-tncn-ca-nhan',
    group: 'quyet-toan',
    title: 'Quyết toán thuế TNCN cá nhân',
    summary: 'Rà soát thu nhập nhiều nguồn, chứng từ giảm trừ gia cảnh và lập tờ khai quyết toán/hoàn thuế TNCN.',
    audience: ['Cá nhân có thu nhập từ 2 nơi trở lên hoặc thuộc diện tự quyết toán thuế TNCN'],
    deliverables: [
      'Tổng hợp chứng từ khấu trừ thuế TNCN và hồ sơ người phụ thuộc',
      'Lập tờ khai quyết toán thuế TNCN và theo dõi hồ sơ hoàn thuế (nếu có)',
    ],
    requiredDocs: ['Chứng từ khấu trừ thuế TNCN', 'CCCD, MST cá nhân, hồ sơ người phụ thuộc'],
    steps: ['Kiểm tra nguồn thu nhập', 'Đối chiếu số thuế đã khấu trừ', 'Nộp tờ khai quyết toán'],
    fromPrice: 800000,
    priceLabel: 'Từ 800.000đ',
    relatedFaq: ['phi-phat-sinh', 'giai-trinh-thue'],
  },
  {
    slug: 'ho-tro-giai-trinh-thue',
    group: 'quyet-toan',
    title: 'Hỗ trợ giải trình & kiểm tra thuế',
    summary: 'Chuẩn bị bảng kê đối chiếu và đại diện giải trình số liệu theo giấy ủy quyền.',
    audience: ['Doanh nghiệp nhận thông báo giải trình hoặc quyết định kiểm tra thuế tại trụ sở'],
    deliverables: [
      'Rà soát toàn bộ tờ khai, hóa đơn và chứng từ liên quan đến kỳ kiểm tra',
      'Lập hồ sơ giải trình và đồng hành làm việc theo phạm vi ủy quyền',
    ],
    requiredDocs: ['Thông báo của cơ quan thuế', 'Bộ sổ sách và chứng từ các kỳ liên quan'],
    steps: ['Đọc thông báo & khoanh vùng rủi ro', 'Tổng hợp chứng từ giải trình', 'Đồng hành làm việc'],
    fromPrice: null,
    priceLabel: 'Báo giá theo hồ sơ',
    relatedFaq: ['giai-trinh-thue', 'hoa-don-rui-ro'],
  },
]

export const SERVICE_GROUPS = [
  { key: 'khoi-su', label: 'Khởi sự & chuyển đổi' },
  { key: 'dinh-ky', label: 'Kế toán & thuế định kỳ' },
  { key: 'quyet-toan', label: 'Quyết toán & hoàn thuế' },
] as const

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug)
}
