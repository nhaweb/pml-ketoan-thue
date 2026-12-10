import type { PortalCase } from '@/lib/types'

export interface PortalRepository {
  lookupByTaxCode(taxCode: string): Promise<PortalCase[]>
  getCaseById(id: string): Promise<PortalCase | null>
  addTicketReply(
    caseId: string,
    subject: string,
    message: string,
  ): Promise<PortalCase | null>
}
