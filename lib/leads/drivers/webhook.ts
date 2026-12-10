import type { Lead } from '@/lib/types'

export async function sendLeadToWebhook(lead: Lead): Promise<{ ok: boolean; driver: 'webhook' }> {
  const url = process.env.LEADS_WEBHOOK_URL
  if (!url) {
    throw new Error('Missing LEADS_WEBHOOK_URL')
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  })

  if (!res.ok) {
    throw new Error(`Webhook error: ${res.status}`)
  }

  return { ok: true, driver: 'webhook' }
}
