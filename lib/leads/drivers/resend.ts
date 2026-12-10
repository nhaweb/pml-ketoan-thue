import type { Lead } from '@/lib/types'

export async function sendLeadToResend(lead: Lead): Promise<{ ok: boolean; driver: 'resend' }> {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.LEADS_NOTIFY_TO
  const from = process.env.LEADS_FROM || 'An Tin Tax <onboarding@resend.dev>'

  if (!apiKey || !to) {
    throw new Error('Missing RESEND_API_KEY or LEADS_NOTIFY_TO')
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `[An Tín Tax] Yêu cầu tư vấn mới: ${lead.service}`,
      text: [
        `Họ tên: ${lead.fullName}`,
        `SĐT/Zalo: ${lead.phone}`,
        `Email: ${lead.email || '(không có)'}`,
        `MST/Công ty: ${lead.taxCodeOrCompany || '(không có)'}`,
        `Dịch vụ: ${lead.service}`,
        `Khung giờ gọi lại: ${lead.callbackWindow || 'linh hoạt'}`,
        `Ghi chú: ${lead.message || '(không có)'}`,
      ].join('\n'),
    }),
  })

  if (!res.ok) {
    throw new Error(`Resend API error: ${res.status}`)
  }

  return { ok: true, driver: 'resend' }
}
