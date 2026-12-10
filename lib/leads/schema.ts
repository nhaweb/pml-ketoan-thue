import { z } from 'zod'

const VN_PHONE_RE = /^(0|\+84)\d{9}$/

export const serviceKeySchema = z.enum(
  [
    'ke-toan-tron-goi',
    'thanh-lap-chuyen-doi',
    'quyet-toan-hoan-thue',
    'hoa-don-dien-tu',
    'bhxh-bang-luong',
    'giai-the-tam-ngung',
    'khac',
  ],
  { error: 'Vui lòng chọn nhu cầu dịch vụ.' },
)

export const leadInputSchema = z.object({
  fullName: z
    .string({ error: 'Vui lòng nhập họ tên.' })
    .trim()
    .min(1, 'Vui lòng nhập họ tên.'),
  phone: z
    .string({ error: 'Vui lòng nhập số điện thoại hoặc Zalo.' })
    .trim()
    .min(1, 'Vui lòng nhập số điện thoại hoặc Zalo.')
    .refine((val) => {
      const normalized = val.replace(/[\s.()-]/g, '')
      return VN_PHONE_RE.test(normalized)
    }, 'Số điện thoại không hợp lệ (VD: 0901234567).'),
  email: z
    .string()
    .trim()
    .email('Email chưa đúng định dạng.')
    .optional()
    .or(z.literal('')),
  taxCodeOrCompany: z.string().trim().optional(),
  service: serviceKeySchema,
  entityType: z.enum(['doanh-nghiep', 'ho-kinh-doanh', 'ca-nhan']).optional(),
  industry: z.enum(['thuong-mai', 'dich-vu', 'xay-dung-san-xuat', 'khac']).optional(),
  companySize: z.string().trim().optional(),
  monthlyInvoices: z.number().int().min(0).max(50000).optional(),
  employees: z.number().int().min(0).max(50000).optional(),
  province: z.string().trim().optional(),
  startTiming: z.enum(['ngay', '1-thang', 'quy-sau', 'tim-hieu']).optional(),
  preferredContact: z.enum(['zalo', 'dien-thoai', 'email']).optional(),
  callbackWindow: z.enum(['sang', 'chieu', 'ngoai-gio']).optional(),
  message: z.string().trim().max(2000, 'Ghi chú tối đa 2000 ký tự.').optional(),
  consent: z.literal(true, {
    error: 'Vui lòng đồng ý chính sách bảo mật & xử lý dữ liệu.',
  }),
  website: z.string().optional(), // honeypot
  formStartedAt: z.number().optional(),
  source: z
    .object({
      page: z.string(),
      utm: z.record(z.string(), z.string()).optional(),
      estimator: z
        .object({
          sector: z.string(),
          invoices: z.number(),
          fee: z.number(),
        })
        .optional(),
    })
    .optional(),
})

export type LeadFormValues = z.infer<typeof leadInputSchema>
