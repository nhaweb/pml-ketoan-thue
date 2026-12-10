'use client'

import { Send } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function TicketReplyForm({ caseId }: { caseId: string }) {
  const router = useRouter()
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!subject.trim() || !message.trim()) {
      setStatus('error')
      setFeedback('Vui lòng nhập tiêu đề và nội dung trao đổi.')
      return
    }
    setStatus('loading')
    setFeedback('')
    try {
      const res = await fetch('/api/portal/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ caseId, subject, message }),
      })
      const json = (await res.json()) as { ok: boolean; message?: string }
      if (!res.ok || !json.ok) {
        setStatus('error')
        setFeedback(json.message || 'Không gửi được trao đổi.')
        return
      }
      setStatus('success')
      setFeedback('Đã ghi nhận trao đổi vào hồ sơ (Demo).')
      setSubject('')
      setMessage('')
      router.refresh()
    } catch {
      setStatus('error')
      setFeedback('Lỗi kết nối mạng.')
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-xs font-extrabold text-[#0B2545]">Gửi trao đổi mới cho chuyên viên</h3>
      <label className="form-label" htmlFor="ticket-subject">
        Tiêu đề
        <input
          id="ticket-subject"
          className="form-input"
          placeholder="Ví dụ: Bổ sung sao kê tháng 11"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </label>
      <label className="form-label" htmlFor="ticket-message">
        Nội dung
        <input
          id="ticket-message"
          className="form-input"
          placeholder="Nhập nội dung cần trao đổi"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      {feedback && (
        <p role="alert" className={status === 'error' ? 'form-error' : 'text-xs font-semibold text-[#0F766E]'}>
          {feedback}
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 text-xs font-bold text-white hover:bg-[#115E59] disabled:opacity-70"
      >
        <Send size={14} /> {status === 'loading' ? 'Đang gửi…' : 'Gửi trao đổi'}
      </button>
    </form>
  )
}
