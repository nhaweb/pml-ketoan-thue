import { site } from '@/content/site'
import type { Lead } from '@/lib/types'

export interface LeadSink {
  name: string
  enabled(): boolean
  send(lead: Lead): Promise<void>
}

function escapeMarkdown(value: string): string {
  return value.replace(/([_*[\]()~`>#+\-=|{}.!])/g, '\\$1')
}

export class EmailSink implements LeadSink {
  name = 'email'

  enabled(): boolean {
    return Boolean(
      process.env.RESEND_API_KEY &&
        (process.env.LEAD_NOTIFY_EMAIL_TO || process.env.LEADS_NOTIFY_TO),
    )
  }

  async send(lead: Lead): Promise<void> {
    const apiKey = process.env.RESEND_API_KEY
    const to = process.env.LEAD_NOTIFY_EMAIL_TO || process.env.LEADS_NOTIFY_TO
    const from =
      process.env.LEAD_NOTIFY_EMAIL_FROM ||
      process.env.LEADS_FROM ||
      `${site.brand} <onboarding@resend.dev>`

    if (!apiKey || !to) {
      throw new Error('EmailSink not configured')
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
        subject: `[${site.brand}] Yêu cầu tư vấn mới: ${lead.service}`,
        text: [
          `Mã yêu cầu: ${lead.id}`,
          `Họ tên: ${lead.fullName}`,
          `SĐT/Zalo: ${lead.phone}`,
          `Email: ${lead.email || '(không có)'}`,
          `MST/Công ty: ${lead.taxCodeOrCompany || '(không có)'}`,
          `Dịch vụ: ${lead.service}`,
          `Quy mô chứng từ: ${lead.companySize || '(chưa chọn)'}`,
          `Khung giờ gọi lại: ${lead.callbackWindow || 'linh hoạt'}`,
          `Ghi chú: ${lead.message || '(không có)'}`,
          `Trang gửi: ${lead.source.page}`,
        ].join('\n'),
      }),
    })

    if (!res.ok) {
      throw new Error(`Resend API error: ${res.status}`)
    }

    // Send short confirmation email only if customer provided an email (no sensitive data)
    if (lead.email) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [lead.email],
          subject: `[${site.brand}] Đã tiếp nhận yêu cầu tư vấn`,
          text: [
            `Chào ${lead.fullName},`,
            '',
            `${site.brand} đã tiếp nhận yêu cầu tư vấn của bạn (mã #${lead.id.slice(0, 8)}).`,
            `Chuyên viên sẽ liên hệ trong giờ làm việc (${site.workingHours.label}).`,
            '',
            `Hotline hỗ trợ: ${site.hotline.display}`,
          ].join('\n'),
        }),
      }).catch(() => {
        // Confirmation email failure should not fail the primary notification
      })
    }
  }
}

export class WebhookSink implements LeadSink {
  name = 'webhook'

  enabled(): boolean {
    return Boolean(process.env.LEAD_WEBHOOK_URL || process.env.LEADS_WEBHOOK_URL)
  }

  async send(lead: Lead): Promise<void> {
    const url = process.env.LEAD_WEBHOOK_URL || process.env.LEADS_WEBHOOK_URL
    if (!url) throw new Error('WebhookSink not configured')

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    })
    if (!res.ok) {
      throw new Error(`Webhook error: ${res.status}`)
    }
  }
}

export class TelegramSink implements LeadSink {
  name = 'telegram'

  enabled(): boolean {
    return Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID)
  }

  async send(lead: Lead): Promise<void> {
    const token = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID
    if (!token || !chatId) throw new Error('TelegramSink not configured')

    const text = [
      `*Yêu cầu tư vấn mới* \\#${escapeMarkdown(lead.id.slice(0, 8))}`,
      `• Khách hàng: ${escapeMarkdown(lead.fullName)}`,
      `• SĐT: ${escapeMarkdown(lead.phone)}`,
      `• Dịch vụ: ${escapeMarkdown(lead.service)}`,
      `• Quy mô: ${escapeMarkdown(lead.companySize || 'Chưa chọn')}`,
      `• Trang: ${escapeMarkdown(lead.source.page)}`,
    ].join('\n')

    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'MarkdownV2',
      }),
    })
    if (!res.ok) {
      throw new Error(`Telegram error: ${res.status}`)
    }
  }
}

export function getDefaultLeadSinks(): LeadSink[] {
  return [new EmailSink(), new WebhookSink(), new TelegramSink()]
}
