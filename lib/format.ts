export function formatMoney(value: number): string {
  return new Intl.NumberFormat('vi-VN').format(Math.round(value)) + 'đ'
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('vi-VN').format(Math.round(value))
}

export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  if (digits.length < 6) return '***'
  return `${digits.slice(0, 3)}****${digits.slice(-3)}`
}

export function maskEmail(email?: string): string | undefined {
  if (!email) return undefined
  const [local, domain] = email.split('@')
  if (!domain) return '***'
  const prefix = local.slice(0, 2)
  return `${prefix}***@${domain}`
}
