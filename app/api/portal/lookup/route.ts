import { NextRequest, NextResponse } from 'next/server'
import { portalRepository } from '@/lib/portal/demo-repository'
import { signDemoSession } from '@/lib/portal/session'

export async function GET(request: NextRequest) {
  const mst = request.nextUrl.searchParams.get('mst')?.trim() ?? ''
  if (!mst) {
    return NextResponse.json(
      { ok: false, message: 'Vui lòng nhập mã số thuế để tra cứu.' },
      { status: 400 },
    )
  }

  const cases = await portalRepository.lookupByTaxCode(mst)
  const response = NextResponse.json({
    ok: true,
    mode: process.env.PORTAL_MODE || 'demo',
    taxCode: mst,
    cases,
    disclaimer: 'Dữ liệu xem trước minh họa (Demo Repository), chưa kết nối cơ quan thuế.',
  })

  if (cases.length > 0) {
    response.cookies.set('antin_demo_portal', signDemoSession(mst), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
    })
  }

  return response
}
