import { maskEmail, maskPhone } from '@/lib/format'
import type { Lead } from '@/lib/types'

export async function sendLeadToLog(lead: Lead): Promise<{ ok: boolean; driver: 'log' }> {
  // Never log raw phone, email, or MST in production (Invariant #8)
  const safePayload = {
    id: lead.id,
    createdAt: lead.createdAt,
    service: lead.service,
    entityType: lead.entityType,
    phone: maskPhone(lead.phone),
    email: maskEmail(lead.email),
    hasCompanyOrMst: Boolean(lead.taxCodeOrCompany),
    callbackWindow: lead.callbackWindow,
    preferredContact: lead.preferredContact,
    sourcePage: lead.source.page,
  }
  if (process.env.NODE_ENV !== 'production') {
    console.info('[AnTinTax][Lead][log]', safePayload)
  }
  return { ok: true, driver: 'log' }
}
