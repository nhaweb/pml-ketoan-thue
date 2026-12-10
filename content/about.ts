export interface AboutStat {
  label: string
  value: string
  verified: boolean
}

export interface TeamMember {
  name: string
  role: string
  credentials: string[]
  photo?: string
  bio?: string
  verified: boolean
}

export interface CertificationItem {
  title: string
  issuer?: string
  image?: string
  verified: boolean
}

export const about = {
  story: [
    'PML Tax được xây dựng với định hướng cung cấp dịch vụ kế toán thuế minh bạch, dễ theo dõi và tuân thủ đúng hạn cho doanh nghiệp nhỏ và vừa cũng như hộ kinh doanh tại Việt Nam.',
    'Chúng tôi tập trung chuẩn hóa quy trình tiếp nhận chứng từ, đối chiếu rủi ro hóa đơn định kỳ và giải thích rõ ràng các nghĩa vụ thuế để chủ doanh nghiệp an tâm vận hành.',
  ],
  stats: [
    { label: 'Thời gian phản hồi trong giờ làm việc', value: 'Trong ngày', verified: true },
    { label: 'Phạm vi hợp đồng & trách nhiệm', value: 'Minh bạch 100%', verified: true },
    { label: 'Năm kinh nghiệm đội ngũ', value: 'Đang cập nhật', verified: false }, // TODO(Nhat)
  ] as AboutStat[],
  values: [
    {
      title: 'Đúng hạn & chủ động',
      text: 'Nhắc lịch chứng từ sớm trước kỳ kê khai, hạn chế tối đa rủi ro chậm nộp tờ khai.',
    },
    {
      title: 'Trung thực số liệu',
      text: 'Không tự ý hạch toán chứng từ chưa đủ căn cứ; luôn cảnh báo rõ điểm cần xác minh.',
    },
    {
      title: 'Chi phí rõ ràng',
      text: 'Thống nhất phạm vi công việc và báo giá trước khi triển khai, không phí ẩn.',
    },
    {
      title: 'Bảo mật hồ sơ',
      text: 'Phân quyền truy cập chứng từ và cam kết bảo mật thông tin tài chính doanh nghiệp.',
    },
  ],
  team: [
    {
      name: 'Chuyên viên phụ trách (đang cập nhật)',
      role: 'Kế toán trưởng / Đại lý thuế',
      credentials: ['Chứng chỉ hành nghề dịch vụ làm thủ tục về thuế (cập nhật)'],
      bio: 'Thông tin nhân sự cụ thể sẽ được cập nhật khi chủ site xác nhận.',
      verified: false, // TODO(Nhat): cập nhật thông tin nhân sự thật
    },
  ] as TeamMember[],
  certifications: [
    {
      title: 'Giấy xác nhận đủ điều kiện kinh doanh dịch vụ làm thủ tục về thuế',
      issuer: 'Cục Thuế (đang cập nhật số hiệu)',
      verified: false, // TODO(Nhat): cập nhật chứng chỉ thật
    },
  ] as CertificationItem[],
}
