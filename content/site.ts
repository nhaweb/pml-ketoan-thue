export const site = {
  brand: 'PML Tax',
  tagline: 'Kế toán thuế trọn gói cho doanh nghiệp',
  legalName: {
    value: 'Công ty TNHH Tư vấn Thuế & Kế toán PML',
    verified: false, // TODO(Nhat): xác nhận tên pháp nhân chính thức
  },
  taxCode: {
    value: '0318456789',
    verified: false, // TODO(Nhat): cập nhật mã số thuế thật và đặt show: true
    show: false,
  },
  license: {
    value: 'GCN ĐLT số 1245/GP-ĐLT',
    verified: false, // TODO(Nhat): xác nhận số giấy phép đại lý thuế và đặt show: true
    show: false,
  },
  address: {
    value: 'Tầng 5, 128 Nguyễn Thị Minh Khai, Quận 3, TP. Hồ Chí Minh',
    verified: false, // TODO(Nhat): cập nhật địa chỉ văn phòng thật
    mapUrl: 'https://maps.google.com/?q=128+Nguyen+Thi+Minh+Khai+Quan+3+TP+Ho+Chi+Minh',
    mapEmbedUrl: '', // TODO(Nhat): dán URL embed Google Maps nếu muốn nhúng iframe
  },
  hotline: {
    display: '1900 633 668',
    tel: '1900633668',
    verified: false, // TODO(Nhat): cập nhật số hotline thật
  },
  zalo: {
    url: 'https://zalo.me/1900633668',
    oaId: '', // TODO(Nhat): Zalo OA ID nếu có
    verified: false, // TODO(Nhat): Zalo OA / số cá nhân thật
  },
  email: {
    value: 'hello@pml.tax',
    verified: false, // TODO(Nhat): email doanh nghiệp thật
  },
  workingHours: {
    label: 'Thứ 2–Thứ 6 · 08:00–17:30',
    schema: 'Mo-Fr 08:00-17:30',
  },
  social: {
    facebook: '', // rỗng => không render
    zalo: '',
    youtube: '',
  },
} as const
