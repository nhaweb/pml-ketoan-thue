'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

export function CamOnTracker({ service, page }: { service: string; page: string }) {
  useEffect(() => {
    trackEvent('lead_submit', { service, page })
  }, [service, page])

  return null
}
