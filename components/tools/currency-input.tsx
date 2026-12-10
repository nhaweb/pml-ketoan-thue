'use client'

import { formatNumber } from '@/lib/format'

export function CurrencyInput({
  id,
  label,
  value,
  onChange,
  className = '',
}: {
  id: string
  label: string
  value: number
  onChange: (value: number) => void
  className?: string
}) {
  return (
    <label className={`form-label ${className}`} htmlFor={id}>
      {label}
      <div className="relative">
        <input
          id={id}
          className="form-input pr-14 tabular-nums"
          inputMode="numeric"
          placeholder="0"
          value={value ? formatNumber(value) : ''}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, '')
            onChange(digits ? Number(digits) : 0)
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600"
        >
          VNĐ
        </span>
      </div>
    </label>
  )
}
