'use server'

import { dispatchLead } from '@/lib/leads/dispatch'
import type { ServiceKey } from '@/lib/types'

export type LeadFieldErrors = Partial<
  Record<'fullName' | 'phone' | 'service' | 'consent' | 'email', string>
>

export interface LeadSubmissionResult {
  ok: boolean
  message: string
  errors?: LeadFieldErrors
}

export async function submitLead(formData: FormData): Promise<LeadSubmissionResult> {
  const payload = {
    fullName: String(formData.get('fullName') ?? formData.get('name') ?? ''),
    phone: String(formData.get('phone') ?? ''),
    email: String(formData.get('email') ?? ''),
    taxCodeOrCompany: String(formData.get('taxCodeOrCompany') ?? formData.get('company') ?? ''),
    service: (String(formData.get('service') ?? formData.get('need') ?? 'ke-toan-tron-goi') ||
      'ke-toan-tron-goi') as ServiceKey,
    consent: formData.get('consent') === 'on' || formData.get('consent') === 'true',
    source: { page: '/' },
  }

  const res = await dispatchLead(payload)
  return {
    ok: res.ok,
    message: res.message,
    errors: res.fieldErrors as LeadFieldErrors | undefined,
  }
}
