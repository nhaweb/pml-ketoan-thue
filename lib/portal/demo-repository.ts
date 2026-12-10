import type { PortalCase } from '@/lib/types'
import type { PortalRepository } from './repository'

const DEMO_CASES: PortalCase[] = [
  {
    id: 'HS-2026-Q4-01',
    taxCode: '0312345678',
    companyName: 'Công ty TNHH Thương mại Minh Phát (Dữ liệu mẫu)',
    period: 'Quý IV/2026',
    title: 'Kê khai thuế GTGT, TNCN & Đối chiếu hóa đơn Quý IV/2026',
    status: 'filing',
    steps: [
      { key: 'received', label: 'Tiếp nhận chứng từ', doneAt: '02/12/2026 09:15' },
      { key: 'bookkeeping', label: 'Kiểm tra & hạch toán', doneAt: '05/12/2026 14:30' },
      { key: 'filing', label: 'Lập tờ khai dự thảo' },
      { key: 'submitted', label: 'Nộp cơ quan thuế' },
    ],
    documents: [
      {
        id: 'doc-1',
        name: 'To-khai-GTGT-Q4-2026-du-thao.pdf',
        uploadedAt: '08/12/2026',
        kind: 'tax-form',
      },
      {
        id: 'doc-2',
        name: 'Bang-ke-hoa-don-dau-vao-Q4.xlsx',
        uploadedAt: '05/12/2026',
        kind: 'invoice',
      },
      {
        id: 'doc-3',
        name: 'Sao-ke-ngan-hang-T10-T11.pdf',
        uploadedAt: '02/12/2026',
        kind: 'bank',
      },
    ],
    tickets: [
      {
        id: 'tk-1',
        subject: 'Xác nhận hóa đơn đầu vào số 0000412',
        status: 'answered',
        messages: [
          {
            from: 'staff',
            at: '06/12/2026 10:20',
            text: 'Chào anh/chị, hóa đơn số 0000412 cần bổ sung biên bản nghiệm thu để đủ điều kiện khấu trừ.',
          },
          {
            from: 'client',
            at: '06/12/2026 15:05',
            text: 'Đã gửi file PDF biên bản nghiệm thu qua email, nhờ chuyên viên kiểm tra giúp.',
          },
        ],
      },
    ],
  },
  {
    id: 'HS-2026-Q3-01',
    taxCode: '0312345678',
    companyName: 'Công ty TNHH Thương mại Minh Phát (Dữ liệu mẫu)',
    period: 'Quý III/2026',
    title: 'Kê khai thuế GTGT, TNCN & Tạm tính TNDN Quý III/2026',
    status: 'done',
    steps: [
      { key: 'received', label: 'Tiếp nhận chứng từ', doneAt: '04/10/2026 10:00' },
      { key: 'bookkeeping', label: 'Kiểm tra & hạch toán', doneAt: '12/10/2026 16:40' },
      { key: 'filing', label: 'Lập tờ khai dự thảo', doneAt: '20/10/2026 11:10' },
      { key: 'submitted', label: 'Nộp cơ quan thuế', doneAt: '25/10/2026 09:05' },
    ],
    documents: [
      {
        id: 'doc-4',
        name: 'Thong-bao-tiep-nhan-GTGT-Q3.xml',
        uploadedAt: '25/10/2026',
        kind: 'tax-form',
      },
    ],
    tickets: [],
  },
]

const runtimeTickets = new Map<string, PortalCase['tickets']>()

export class DemoPortalRepository implements PortalRepository {
  async lookupByTaxCode(taxCode: string): Promise<PortalCase[]> {
    const clean = taxCode.replace(/\s+/g, '')
    if (!clean) return []
    const exact = DEMO_CASES.filter((c) => c.taxCode === clean)
    const base = exact.length > 0 ? exact : []
    return base.map((c) => ({
      ...c,
      tickets: runtimeTickets.get(c.id) ?? c.tickets,
    }))
  }

  async getCaseById(id: string): Promise<PortalCase | null> {
    const found = DEMO_CASES.find((c) => c.id === id)
    if (!found) return null
    return {
      ...found,
      tickets: runtimeTickets.get(found.id) ?? found.tickets,
    }
  }

  async addTicketReply(
    caseId: string,
    subject: string,
    message: string,
  ): Promise<PortalCase | null> {
    const found = await this.getCaseById(caseId)
    if (!found) return null
    const now = new Date().toLocaleString('vi-VN')
    const newTicket = {
      id: `tk-${Date.now()}`,
      subject: subject.trim() || 'Trao đổi hồ sơ',
      status: 'open' as const,
      messages: [{ from: 'client' as const, at: now, text: message.trim() }],
    }
    const updated = [...found.tickets, newTicket]
    runtimeTickets.set(caseId, updated)
    return { ...found, tickets: updated }
  }
}

export const portalRepository: PortalRepository = new DemoPortalRepository()
