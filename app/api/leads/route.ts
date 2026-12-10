import { createHash } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { dispatchLead } from '@/lib/leads/dispatch'
import { checkRateLimit } from '@/lib/rate-limit'

export async function POST(request: NextRequest) {
  const rawIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'local'
  const ipHash = createHash('sha256').update(rawIp).digest('hex').slice(0, 16)

  // Rate-limit: 5 requests / 10 minutes / IP-hash
  if (!checkRateLimit(`lead:${ipHash}`, 5, 10 * 60_000)) {
    return NextResponse.json(
      { ok: false, message: 'Bạn thao tác quá nhanh, vui lòng thử lại sau ít phút.' },
      { status: 429 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Dữ liệu gửi lên không hợp lệ.' },
      { status: 400 },
    )
  }

  const result = await dispatchLead(body)
  return NextResponse.json(result, { status: result.status })
}
