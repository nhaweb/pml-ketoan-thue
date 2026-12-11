'use client'

import { ArrowDownRight, ArrowRight, Check, Clock3, LockKeyhole } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import type { PortalCase } from '@/lib/types'

export function ClientPortalLookup() {
  const [mst, setMst] = useState('')
  const [cases, setCases] = useState<PortalCase[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function runLookup(targetMst: string) {
    const clean = targetMst.trim()
    if (!clean) {
      setError('Vui lòng nhập mã số thuế để tra cứu.')
      setCases(null)
      return
    }
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`/api/portal/lookup?mst=${encodeURIComponent(clean)}`)
      const json = (await res.json()) as { ok: boolean; cases?: PortalCase[]; message?: string }
      if (!res.ok || !json.ok) {
        setError(json.message || 'Không thể tra cứu lúc này.')
        setCases(null)
      } else {
        setCases(json.cases ?? [])
      }
    } catch {
      setError('Lỗi kết nối khi tra cứu.')
      setCases(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="portal" className="section-wrap">
      <div className="portal-card">
        <div className="portal-copy">
          <span className="eyebrow text-[#5EEAD4]">BẢN MINH HỌA — DỮ LIỆU MẪU</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white">
            Hồ sơ của bạn,
            <br />
            <span className="text-teal-300">luôn trong tầm tay.</span>
          </h2>
          <p className="mt-4 max-w-sm text-[15px] leading-6 text-slate-300">
            Tra cứu tiến độ kê khai, chứng từ và trao đổi trực tiếp với chuyên viên phụ trách.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/cong-khach-hang"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0F766E] px-4 text-sm font-bold text-white hover:bg-[#115E59]"
            >
              Mở Cổng khách hàng (Bản xem trước) <ArrowRight size={14} />
            </Link>
          </div>
          <div className="mt-6 flex items-center gap-2 text-[13px] text-slate-300">
            <LockKeyhole size={15} className="text-teal-300" /> Chế độ xem trước minh họa (Demo Repository)
          </div>
        </div>

        <div className="portal-panel">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              void runLookup(mst)
            }}
            noValidate
          >
            <label htmlFor="mst" className="text-xs font-bold text-[#0B2545]">
              Mã số thuế doanh nghiệp
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="mst"
                name="mst"
                required
                className="form-input min-w-0 flex-1"
                placeholder="Nhập mã số thuế (ví dụ 0312345678)"
                value={mst}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'mst-error' : undefined}
                onChange={(e) => {
                  setMst(e.target.value)
                  setError('')
                }}
              />
              <button
                type="submit"
                disabled={loading}
                className="min-h-11 cursor-pointer rounded-xl bg-[#0F766E] px-4 text-xs font-bold text-white hover:bg-[#115E59] disabled:opacity-70"
              >
                {loading ? 'Đang tìm…' : 'Tra cứu'}
              </button>
            </div>
            {error && (
              <p id="mst-error" role="alert" className="form-error mt-2">
                {error}
              </p>
            )}
          </form>

          <button
            type="button"
            onClick={() => {
              setMst('0312345678')
              void runLookup('0312345678')
            }}
            className="mt-2 min-h-11 cursor-pointer text-left text-[13px] font-semibold text-[#0F766E] underline underline-offset-2"
          >
            Điền thử MST mẫu 0312345678
          </button>

          {cases !== null && (
            <div className="mt-3 border-t border-slate-100 pt-4" role="status" aria-live="polite">
              {cases.length === 0 ? (
                <p className="text-xs text-slate-600">
                  Chưa tìm thấy hồ sơ mẫu cho MST <strong>{mst}</strong>. Thử MST mẫu{' '}
                  <strong>0312345678</strong> hoặc mở trang Cổng khách hàng.
                </p>
              ) : (
                <>
                  <div className="mb-3 flex items-center justify-between">
                    <strong className="text-sm text-[#0B2545]">Hồ sơ kỳ gần nhất</strong>
                    <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[13px] font-bold text-[#0F766E]">
                      MST {mst}
                    </span>
                  </div>
                  <div className="grid gap-2">
                    {cases.map((item) => (
                      <Link
                        key={item.id}
                        href={`/cong-khach-hang/ho-so/${item.id}`}
                        className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3 transition hover:bg-teal-50/70"
                      >
                        <span className="text-[13px] font-semibold text-slate-700">
                          {item.period} · {item.title}
                        </span>
                        <span className="flex shrink-0 items-center gap-1 text-[13px] font-bold text-[#0F766E]">
                          {item.status === 'done' ? <Check size={12} /> : <Clock3 size={12} />}
                          {item.status === 'done' ? 'Hoàn tất' : 'Đang xử lý'}
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/cong-khach-hang/ho-so"
                    className="mt-2 inline-flex min-h-11 items-center gap-1 text-[13px] font-bold text-[#0F766E]"
                  >
                    Xem toàn bộ hồ sơ mẫu <ArrowDownRight size={13} />
                  </Link>
                </>
              )}
              <p className="text-[13px] leading-5 text-slate-600">
                Đây là dữ liệu minh họa, không truy vấn hồ sơ thuế thực tế.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
