import { randomUUID } from 'node:crypto'
import { site } from '@/content/site'
import { maskPhone } from '@/lib/format'
import type { Lead } from '@/lib/types'
import { leadInputSchema, type LeadFormValues } from './schema'
import { getDefaultLeadSinks, type LeadSink } from './sinks'

export interface DispatchLeadResult {
  ok: boolean
  status: number
  id?: string
  mode?: 'sinks' | 'dev-log' | 'ignored'
  message: string
  fieldErrors?: Record<string, string>
}

export async function dispatchLead(
  rawInput: unknown,
  options?: { sinks?: LeadSink[]; isProduction?: boolean },
): Promise<DispatchLeadResult> {
  const parsed = leadInputSchema.safeParse(rawInput)
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form')
      if (!fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return {
      ok: false,
      status: 400,
      message: 'Vui lòng kiểm tra lại các thông tin bắt buộc.',
      fieldErrors,
    }
  }

  const data: LeadFormValues = parsed.data

  // Anti-spam: honeypot or too-fast submission (< 3s)
  if (data.website && data.website.trim().length > 0) {
    return {
      ok: true,
      status: 200,
      id: 'ignored',
      mode: 'ignored',
      message: 'Đã tiếp nhận yêu cầu.',
    }
  }
  if (typeof data.formStartedAt === 'number' && Date.now() - data.formStartedAt < 3000) {
    return {
      ok: true,
      status: 200,
      id: 'ignored',
      mode: 'ignored',
      message: 'Đã tiếp nhận yêu cầu.',
    }
  }

  const lead: Lead = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    fullName: data.fullName,
    phone: data.phone,
    email: data.email || undefined,
    taxCodeOrCompany: data.taxCodeOrCompany || undefined,
    service: data.service,
    entityType: data.entityType,
    industry: data.industry,
    companySize: data.companySize,
    monthlyInvoices: data.monthlyInvoices,
    employees: data.employees,
    province: data.province,
    startTiming: data.startTiming,
    preferredContact: data.preferredContact,
    callbackWindow: data.callbackWindow,
    message: data.message,
    consent: true,
    source: data.source ?? { page: '/' },
  }

  const sinks = (options?.sinks ?? getDefaultLeadSinks()).filter((s) => s.enabled())
  const isProd = options?.isProduction ?? process.env.NODE_ENV === 'production'

  if (sinks.length === 0) {
    if (!isProd) {
      console.info('[AnTinTax][Lead][dev-log]', {
        id: lead.id,
        service: lead.service,
        sourcePage: lead.source.page,
        phone: maskPhone(lead.phone),
      })
      return {
        ok: true,
        status: 200,
        id: lead.id,
        mode: 'dev-log',
        message: 'Chế độ dev: chưa gửi tới kênh nào.',
      }
    }
    return {
      ok: false,
      status: 503,
      message: `Chưa thể gửi yêu cầu lúc này. Vui lòng gọi ${site.hotline.display} hoặc nhắn Zalo.`,
    }
  }

  const settled = await Promise.allSettled(sinks.map((sink) => sink.send(lead)))
  const succeeded = settled.filter((r) => r.status === 'fulfilled').length

  // Production log: only safe masked fields
  console.info('[AnTinTax][Lead]', {
    id: lead.id,
    service: lead.service,
    sourcePage: lead.source.page,
    phone: maskPhone(lead.phone),
    sinksSucceeded: succeeded,
  })

  if (succeeded === 0) {
    return {
      ok: false,
      status: 503,
      message: `Chưa thể gửi yêu cầu lúc này. Vui lòng gọi ${site.hotline.display} hoặc nhắn Zalo.`,
    }
  }

  return {
    ok: true,
    status: 200,
    id: lead.id,
    mode: 'sinks',
    message: `Chúng tôi đã nhận yêu cầu (mã #${lead.id.slice(0, 8)}). Chuyên viên sẽ liên hệ trong giờ làm việc (${site.workingHours.label}).`,
  }
}
