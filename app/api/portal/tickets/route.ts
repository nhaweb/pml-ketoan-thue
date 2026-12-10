import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { portalRepository } from '@/lib/portal/demo-repository'

const ticketSchema = z.object({
  caseId: z.string().min(1),
  subject: z.string().trim().min(2, 'Vui lòng nhập tiêu đề trao đổi.'),
  message: z.string().trim().min(3, 'Vui lòng nhập nội dung.'),
})

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, message: 'Dữ liệu không hợp lệ.' }, { status: 400 })
  }

  const parsed = ticketSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: parsed.error.issues[0]?.message ?? 'Thiếu thông tin.' },
      { status: 400 },
    )
  }

  const updated = await portalRepository.addTicketReply(
    parsed.data.caseId,
    parsed.data.subject,
    parsed.data.message,
  )

  if (!updated) {
    return NextResponse.json({ ok: false, message: 'Không tìm thấy hồ sơ.' }, { status: 404 })
  }

  return NextResponse.json({ ok: true, caseItem: updated })
}
