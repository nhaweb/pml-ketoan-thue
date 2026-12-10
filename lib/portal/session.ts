import { createHmac, timingSafeEqual } from 'node:crypto'

export function signDemoSession(taxCode: string): string {
  const secret = process.env.PORTAL_SESSION_SECRET || 'dev-demo-secret-only'
  const sig = createHmac('sha256', secret).update(taxCode).digest('hex')
  return `${taxCode}.${sig}`
}

export function verifyDemoSession(token: string | undefined): string | null {
  if (!token || !token.includes('.')) return null
  const [taxCode, sig] = token.split('.')
  if (!taxCode || !sig) return null
  const expected = signDemoSession(taxCode).split('.')[1]
  try {
    const a = Buffer.from(sig, 'hex')
    const b = Buffer.from(expected, 'hex')
    if (a.length !== b.length) return null
    return timingSafeEqual(a, b) ? taxCode : null
  } catch {
    return null
  }
}
