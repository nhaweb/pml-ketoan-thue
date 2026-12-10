export type ServiceKey =
  | 'ke-toan-tron-goi'
  | 'thanh-lap-chuyen-doi'
  | 'quyet-toan-hoan-thue'
  | 'hoa-don-dien-tu'
  | 'bhxh-bang-luong'
  | 'giai-the-tam-ngung'
  | 'khac'

export type Lead = {
  id: string
  createdAt: string
  fullName: string
  phone: string
  email?: string
  taxCodeOrCompany?: string
  service: ServiceKey
  entityType?: 'doanh-nghiep' | 'ho-kinh-doanh' | 'ca-nhan'
  industry?: 'thuong-mai' | 'dich-vu' | 'xay-dung-san-xuat' | 'khac'
  monthlyInvoices?: number
  employees?: number
  companySize?: string
  province?: string
  startTiming?: 'ngay' | '1-thang' | 'quy-sau' | 'tim-hieu'
  preferredContact?: 'zalo' | 'dien-thoai' | 'email'
  callbackWindow?: 'sang' | 'chieu' | 'ngoai-gio'
  message?: string
  consent: true
  source: {
    page: string
    utm?: Record<string, string>
    estimator?: { sector: string; invoices: number; fee: number }
  }
}

export type Plan = {
  key: string
  name: string
  audience: string
  pricePerMonth: number | null
  billing: 'quarter' | 'year'
  features: string[]
  popular?: boolean
}

export type Service = {
  slug: string
  group: 'khoi-su' | 'dinh-ky' | 'quyet-toan'
  title: string
  summary: string
  audience: string[]
  deliverables: string[]
  requiredDocs: string[]
  steps: string[]
  fromPrice: number | null
  priceLabel?: string
  relatedFaq: string[]
}

export type DeadlineEntityType =
  | 'dn-thang'
  | 'dn-quy'
  | 'hkd'
  | 'to-chuc-tra-thu-nhap'
  | 'ca-nhan'

export type Deadline = {
  key: string
  label: string
  appliesTo: DeadlineEntityType[]
  rule: {
    type: 'monthly' | 'quarterly' | 'yearly'
    day?: number
    monthOffset?: number
    endOfMonth?: boolean
  }
  note?: string
  verified: boolean
  source?: string
}

export type CaseStatus =
  | 'received'
  | 'bookkeeping'
  | 'filing'
  | 'submitted'
  | 'needs_info'
  | 'done'

export type PortalCase = {
  id: string
  taxCode: string
  companyName: string
  period: string
  title: string
  status: CaseStatus
  steps: { key: string; label: string; doneAt?: string }[]
  documents: {
    id: string
    name: string
    uploadedAt: string
    kind: 'invoice' | 'bank' | 'contract' | 'tax-form' | 'other'
  }[]
  tickets: {
    id: string
    subject: string
    status: 'open' | 'answered' | 'closed'
    messages: { from: 'client' | 'staff'; at: string; text: string }[]
  }[]
}
