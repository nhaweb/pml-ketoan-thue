export function getBaseUrl(): string {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined)

  const fallback =
    process.env.NODE_ENV === 'production'
      ? 'https://thue-hub.vercel.app'
      : 'http://localhost:3000'

  return (envUrl || fallback).replace(/\/$/, '')
}

export function absoluteUrl(path: string): string {
  const base = getBaseUrl()
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${base}${normalized}`
}
