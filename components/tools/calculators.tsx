'use client'

import {
  BriefcaseBusiness,
  Calculator,
  Check,
  RotateCcw,
  Send,
  Store,
  Wallet,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { formatMoney } from '@/lib/format'
import { estimateAccountingFee, FEE_SECTORS } from '@/lib/pricing/estimate'
import { calculateCit } from '@/lib/tax/cit'
import { calculateHkd2026 } from '@/lib/tax/hkd'
import { calculatePit2026 } from '@/lib/tax/pit'
import {
  CIT_RULES,
  HKD_RULES_2026,
  PIT_RULES_2026,
  TAX_RULES_UPDATED_AT,
  VAT_RULES,
} from '@/lib/tax/rules'
import { calculateVat } from '@/lib/tax/vat'
import { CurrencyInput } from './currency-input'

function sendEstimatorToLeadForm(payload: {
  sector: string
  invoices: number
  fee: number
  isAccountingFee?: boolean
  summary: string
}) {
  window.dispatchEvent(new CustomEvent('pml:estimator', { detail: payload }))
  const formEl = document.getElementById('bao-gia')
  if (formEl) {
    formEl.scrollIntoView({ behavior: 'smooth' })
  }
}

export function FeeCalculator() {
  const [sector, setSector] = useState<string>('Thương mại')
  const [invoices, setInvoices] = useState(35)
  const price = useMemo(() => estimateAccountingFee(sector, invoices), [sector, invoices])

  return (
    <div className="tool-card">
      <div className="tool-title">
        <span className="icon-tile">
          <Calculator size={20} />
        </span>
        <div>
          <h3>Ước tính phí kế toán</h3>
          <p>Tùy chỉnh theo quy mô chứng từ · Cập nhật: {TAX_RULES_UPDATED_AT}</p>
        </div>
      </div>

      <label htmlFor="sector" className="mt-6 block text-sm font-bold text-slate-700">
        Lĩnh vực hoạt động
      </label>
      <select
        id="sector"
        className="form-input mt-2"
        value={sector}
        onChange={(e) => setSector(e.target.value)}
      >
        {FEE_SECTORS.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>

      <div className="mt-5 flex items-center justify-between">
        <label htmlFor="invoice-range" className="text-sm font-bold text-slate-700">
          Hóa đơn phát sinh / tháng
        </label>
        <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-sm font-extrabold tabular-nums text-[#0F766E]">
          {invoices}
          {invoices === 200 ? '+' : ''} hóa đơn
        </span>
      </div>
      <input
        id="invoice-range"
        type="range"
        min="0"
        max="200"
        value={invoices}
        onChange={(e) => setInvoices(Number(e.target.value))}
        className="mt-4 w-full accent-[#0F766E]"
      />
      <div className="flex justify-between text-[13px] text-slate-500">
        <span>0</span>
        <span>100</span>
        <span>200+</span>
      </div>

      <div className="mt-5 rounded-2xl bg-[#f2faf9] p-5" aria-live="polite">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700">Gói tham khảo</span>
          <span className="rounded-full bg-white px-2.5 py-1 text-[13px] font-bold text-[#0F766E]">
            Ước tính tham khảo
          </span>
        </div>
        <p className="mt-3 text-[28px] font-extrabold tracking-tight text-[#0B2545] tabular-nums">
          {formatMoney(price)}
          <span className="text-sm font-semibold text-slate-500"> / tháng</span>
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2 text-[13px] text-slate-700">
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-[#0F766E]" /> Kê khai thuế định kỳ
          </span>
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-[#0F766E]" /> Hạch toán chứng từ
          </span>
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-[#0F766E]" /> Báo cáo tài chính năm
          </span>
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-[#0F766E]" /> Tư vấn chuyên viên
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setSector('Thương mại')
            setInvoices(35)
          }}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw size={14} /> Đặt lại
        </button>
        <button
          type="button"
          onClick={() =>
            sendEstimatorToLeadForm({
              sector,
              invoices,
              fee: price,
              isAccountingFee: true,
              summary: `Ước tính phí kế toán: ${sector}, ${invoices} hóa đơn/tháng (~${formatMoney(price)})`,
            })
          }
          className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#0B2545] px-4 text-xs font-bold text-white hover:bg-slate-800"
        >
          <Send size={14} /> Gửi kết quả cho chuyên viên
        </button>
      </div>

      <p className="mt-3 text-[13px] leading-5 text-slate-600">
        Đây là ước tính tham khảo theo số chứng từ, không phải giá niêm yết; phí chính thức tùy hồ sơ và hợp đồng.
      </p>
    </div>
  )
}

export function PitCalculator() {
  const [gross, setGross] = useState(35_000_000)
  const [dependents, setDependents] = useState('1')
  const [ins, setIns] = useState(3_675_000)
  const dep = Math.max(0, Number(dependents) || 0)

  const result = useMemo(
    () =>
      calculatePit2026({
        grossIncome: gross,
        mandatoryInsurance: ins,
        dependents: dep,
      }),
    [gross, ins, dep],
  )

  return (
    <div className="tool-card">
      <div className="tool-title">
        <span className="icon-tile">
          <Wallet size={20} />
        </span>
        <div>
          <h3>Tính nhanh thuế TNCN (2026)</h3>
          <p>Biểu lũy tiến 5 bậc · Cập nhật: {TAX_RULES_UPDATED_AT}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <CurrencyInput
          id="tax-income"
          label="Tổng thu nhập tháng (VNĐ)"
          value={gross}
          onChange={setGross}
        />
        <label className="form-label" htmlFor="tax-dependents">
          Người phụ thuộc
          <input
            id="tax-dependents"
            className="form-input tabular-nums"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="0"
            value={dependents}
            onKeyDown={(e) => {
              if (['-', '+', '.', ',', 'e', 'E'].includes(e.key)) {
                e.preventDefault()
              }
            }}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, '')
              if (!digits) {
                setDependents('')
                return
              }
              setDependents(String(Math.min(20, Number(digits))))
            }}
          />
        </label>
        <CurrencyInput
          id="tax-insurance"
          label="Bảo hiểm bắt buộc đóng (VNĐ)"
          value={ins}
          onChange={setIns}
          className="sm:col-span-2"
        />
      </div>

      <div className="mt-5 rounded-2xl bg-[#f2faf9] p-5" aria-live="polite">
        <div className="grid gap-2 border-b border-teal-100 pb-3 text-[13px]">
          <div className="flex items-center justify-between">
            <span className="text-slate-600">Giảm trừ bản thân</span>
            <span className="tabular-nums font-semibold text-slate-800">
              {formatMoney(result.personalDeduction)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">Giảm trừ người phụ thuộc ({dep})</span>
            <span className="tabular-nums font-semibold text-slate-800">
              {formatMoney(result.dependentDeduction)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-700 font-semibold">Thu nhập tính thuế</span>
            <strong className="tabular-nums text-[#0B2545]">
              {formatMoney(result.taxableIncome)}
            </strong>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3">
          <span className="text-sm font-semibold text-slate-700">Thuế TNCN tạm tính</span>
          <strong className="text-xl tabular-nums text-[#0F766E]">
            {formatMoney(result.totalTax)}
          </strong>
        </div>

        {result.breakdown.length > 0 && (
          <div className="mt-3 overflow-x-auto border-t border-teal-100 pt-3">
            <table className="w-full text-left text-[13px]">
              <caption className="sr-only">Chi tiết từng bậc thuế TNCN</caption>
              <thead>
                <tr className="text-slate-500">
                  <th className="pb-1 font-semibold">Bậc thu nhập</th>
                  <th className="pb-1 font-semibold">Thuế suất</th>
                  <th className="pb-1 text-right font-semibold">Tiền thuế</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-teal-100/70">
                {result.breakdown.map((b) => (
                  <tr key={b.label}>
                    <td className="py-1 text-slate-700">{b.label}</td>
                    <td className="py-1 tabular-nums text-slate-700">{Math.round(b.rate * 100)}%</td>
                    <td className="py-1 text-right tabular-nums font-semibold text-[#0B2545]">
                      {formatMoney(b.taxAmount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setGross(35_000_000)
            setDependents('1')
            setIns(3_675_000)
          }}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw size={14} /> Đặt lại
        </button>
        <button
          type="button"
          onClick={() =>
            sendEstimatorToLeadForm({
              sector: 'Thuế TNCN',
              invoices: dep,
              fee: result.totalTax,
              summary: `Ước tính TNCN 2026: Thu nhập ${formatMoney(gross)}, ${dep} NPT → Thuế tạm tính ${formatMoney(result.totalTax)}`,
            })
          }
          className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#0B2545] px-4 text-xs font-bold text-white hover:bg-slate-800"
        >
          <Send size={14} /> Gửi kết quả cho chuyên viên
        </button>
      </div>

      <p className="mt-3 text-[13px] leading-5 text-slate-600">
        {PIT_RULES_2026.brackets5.verified
          ? `Kết quả mang tính tham khảo theo quy định hiện hành tại ngày ${TAX_RULES_UPDATED_AT}.`
          : `Tham khảo: ${PIT_RULES_2026.personalDeduction.source} (15,5 triệu đồng/tháng & 6,2 triệu đồng/người phụ thuộc) và biểu 5 bậc. Cập nhật: ${TAX_RULES_UPDATED_AT}.`}
      </p>
    </div>
  )
}

export function CitVatCalculator() {
  const [mode, setMode] = useState<'cit' | 'vat'>('cit')
  const [rev, setRev] = useState(500_000_000)
  const [exp, setExp] = useState(380_000_000)
  const [citRate, setCitRate] = useState('0.2')
  const [vatMethod, setVatMethod] = useState<'deduction' | 'direct'>('deduction')
  const [inputVat, setInputVat] = useState(22_000_000)
  const [vatRate, setVatRate] = useState('0.1')
  const [directRate, setDirectRate] = useState('0.01')

  const citResult = useMemo(
    () => calculateCit({ revenue: rev, deductibleExpense: exp, rate: Number(citRate) }),
    [rev, exp, citRate],
  )
  const vatResult = useMemo(
    () =>
      calculateVat({
        method: vatMethod,
        revenue: rev,
        outputRate: Number(vatRate),
        inputVat,
        directRate: Number(directRate),
      }),
    [vatMethod, rev, vatRate, inputVat, directRate],
  )

  return (
    <div className="tool-card lg:col-span-2">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="tool-title">
          <span className="icon-tile">
            <BriefcaseBusiness size={20} />
          </span>
          <div>
            <h3>Ước tính thuế TNDN &amp; GTGT</h3>
            <p>Tham khảo nhanh trước kỳ kê khai · Cập nhật: {TAX_RULES_UPDATED_AT}</p>
          </div>
        </div>
        <div role="tablist" aria-label="Chọn loại thuế tạm tính" className="inline-flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'cit'}
            onClick={() => setMode('cit')}
            className={`min-h-11 cursor-pointer rounded-lg px-4 text-xs font-bold transition ${
              mode === 'cit' ? 'bg-[#0B2545] text-white' : 'text-slate-700'
            }`}
          >
            Thuế TNDN (20%)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'vat'}
            onClick={() => setMode('vat')}
            className={`min-h-11 cursor-pointer rounded-lg px-4 text-xs font-bold transition ${
              mode === 'vat' ? 'bg-[#0B2545] text-white' : 'text-slate-700'
            }`}
          >
            Thuế GTGT
          </button>
        </div>
      </div>

      {mode === 'cit' ? (
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            <CurrencyInput
              id="cit-revenue"
              label="Doanh thu kỳ tính thuế (VNĐ)"
              value={rev}
              onChange={setRev}
            />
            <CurrencyInput
              id="cit-expense"
              label="Chi phí được trừ ước tính (VNĐ)"
              value={exp}
              onChange={setExp}
            />
            <label className="form-label sm:col-span-2" htmlFor="cit-rate">
              Thuế suất TNDN áp dụng
              <select
                id="cit-rate"
                className="form-input"
                value={citRate}
                onChange={(e) => setCitRate(e.target.value)}
              >
                {CIT_RULES.rates.map((r) => (
                  <option key={r.value} value={String(r.value)}>
                    {r.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="rounded-2xl bg-[#f2faf9] p-5" aria-live="polite">
            <div className="flex items-center justify-between border-b border-teal-100 pb-3 text-[13px]">
              <span className="text-slate-700">Thu nhập chịu thuế tạm tính</span>
              <strong className="tabular-nums text-[#0B2545]">
                {formatMoney(citResult.taxableProfit)}
              </strong>
            </div>
            <div className="flex items-center justify-between pt-3">
              <span className="text-sm font-semibold text-slate-700">
                Thuế TNDN tạm tính ({Math.round(citResult.rate * 100)}%)
              </span>
              <strong className="text-xl tabular-nums text-[#0F766E]">
                {formatMoney(citResult.taxAmount)}
              </strong>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="form-label" htmlFor="vat-method">
              Phương pháp tính thuế GTGT
              <select
                id="vat-method"
                className="form-input"
                value={vatMethod}
                onChange={(e) => setVatMethod(e.target.value as 'deduction' | 'direct')}
              >
                <option value="deduction">Khấu trừ (đầu ra − đầu vào)</option>
                <option value="direct">Trực tiếp trên doanh thu</option>
              </select>
            </label>
            <CurrencyInput
              id="vat-revenue"
              label="Doanh thu chưa VAT / kỳ (VNĐ)"
              value={rev}
              onChange={setRev}
            />
            {vatMethod === 'deduction' ? (
              <>
                <label className="form-label" htmlFor="vat-rate">
                  Thuế suất đầu ra
                  <select
                    id="vat-rate"
                    className="form-input"
                    value={vatRate}
                    onChange={(e) => setVatRate(e.target.value)}
                  >
                    {VAT_RULES.deductionRates.map((r) => (
                      <option key={r.value} value={String(r.value)}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </label>
                <CurrencyInput
                  id="vat-input"
                  label="Thuế GTGT đầu vào được khấu trừ (VNĐ)"
                  value={inputVat}
                  onChange={setInputVat}
                />
              </>
            ) : (
              <label className="form-label sm:col-span-2" htmlFor="vat-direct-rate">
                Tỷ lệ % GTGT theo nhóm ngành
                <select
                  id="vat-direct-rate"
                  className="form-input"
                  value={directRate}
                  onChange={(e) => setDirectRate(e.target.value)}
                >
                  {VAT_RULES.directRates.map((r) => (
                    <option key={r.value} value={String(r.value)}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
          <div className="rounded-2xl bg-[#f2faf9] p-5" aria-live="polite">
            <div className="flex items-center justify-between border-b border-teal-100 pb-3 text-xs">
              <span className="text-slate-700">
                {vatMethod === 'deduction' ? 'Thuế GTGT đầu ra ước tính' : 'Phương pháp trực tiếp'}
              </span>
              <strong className="tabular-nums text-[#0B2545]">
                {vatMethod === 'deduction'
                  ? formatMoney(vatResult.outputVat)
                  : `${Number(directRate) * 100}% doanh thu`}
              </strong>
            </div>
            <div className="flex items-center justify-between pt-3">
              <span className="text-xs font-semibold text-slate-700">Thuế GTGT phải nộp tạm tính</span>
              <strong className="text-xl tabular-nums text-[#0F766E]">
                {formatMoney(vatResult.taxPayable)}
              </strong>
            </div>
          </div>
        </div>
      )}

      <p className="mt-3 text-[13px] leading-5 text-slate-600">
        Căn cứ: {mode === 'cit' ? CIT_RULES.standardRate.source : VAT_RULES.source}. Số liệu chỉ mang tính ước tính tham khảo, không thay thế tư vấn hồ sơ thực tế.
      </p>
    </div>
  )
}

export function HkdCalculator({ enabled = true }: { enabled?: boolean }) {
  const [annualRevenue, setAnnualRevenue] = useState(650_000_000)
  const [annualExpense, setAnnualExpense] = useState(450_000_000)
  const [sectorKey, setSectorKey] = useState<string>(HKD_RULES_2026.sectorRates[0].key)
  const [method, setMethod] = useState<'revenue_rate' | 'profit_15'>('revenue_rate')

  const result = useMemo(
    () => calculateHkd2026({ annualRevenue, sectorKey, method, annualExpense }),
    [annualRevenue, sectorKey, method, annualExpense],
  )

  if (!enabled) return null

  return (
    <div className="tool-card">
      <div className="tool-title">
        <span className="icon-tile">
          <Store size={20} />
        </span>
        <div>
          <h3>Ước tính nghĩa vụ thuế Hộ kinh doanh (NĐ 68/2026)</h3>
          <p>
            Miễn thuế ≤ 500 triệu/năm từ 01/01/2026 · Cập nhật: {TAX_RULES_UPDATED_AT}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <CurrencyInput
          id="hkd-revenue"
          label="Doanh thu dự kiến / năm (VNĐ)"
          value={annualRevenue}
          onChange={setAnnualRevenue}
        />
        <label className="form-label" htmlFor="hkd-method">
          Phương pháp tính TNCN
          <select
            id="hkd-method"
            className="form-input"
            value={method}
            onChange={(e) => setMethod(e.target.value as 'revenue_rate' | 'profit_15')}
          >
            <option value="revenue_rate">Tỷ lệ % trên phần doanh thu vượt 500tr</option>
            <option value="profit_15">15% × (Doanh thu − Chi phí hợp lệ)</option>
          </select>
        </label>
        {method === 'profit_15' && (
          <CurrencyInput
            id="hkd-expense"
            label="Chi phí hợp lệ ước tính / năm (VNĐ)"
            value={annualExpense}
            onChange={setAnnualExpense}
            className="sm:col-span-2"
          />
        )}
        <label className="form-label sm:col-span-2" htmlFor="hkd-sector">
          Nhóm ngành kinh doanh (xác định tỷ lệ GTGT &amp; TNCN)
          <select
            id="hkd-sector"
            className="form-input"
            value={sectorKey}
            onChange={(e) => setSectorKey(e.target.value)}
          >
            {HKD_RULES_2026.sectorRates.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label} ({Math.round(s.vatRate * 100)}% GTGT +{' '}
                {Number((s.pitRate * 100).toFixed(1))}% TNCN)
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 rounded-2xl bg-[#f2faf9] p-5" aria-live="polite">
        <div className="grid gap-2 border-b border-teal-100 pb-3 text-[13px]">
          <div className="flex items-center justify-between">
            <span className="text-slate-700">Thuế GTGT (tính trên toàn bộ doanh thu khi &gt; 500tr)</span>
            <strong className="tabular-nums text-[#0B2545]">
              {formatMoney(result.estimatedVat)}
            </strong>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-700">
              Thuế TNCN ({method === 'profit_15' ? '15% × lợi nhuận' : 'trên phần vượt 500tr'})
            </span>
            <strong className="tabular-nums text-[#0B2545]">
              {formatMoney(result.estimatedPit)}
            </strong>
          </div>
        </div>
        <div className="flex items-center justify-between pt-3">
          <span className="text-sm font-semibold text-slate-700">
            Tổng thuế ước tính / năm
          </span>
          <strong className="text-xl tabular-nums text-[#0F766E]">
            {result.isExempt ? '0đ (Thuộc diện miễn)' : formatMoney(result.totalEstimatedTax)}
          </strong>
        </div>
        {result.requiresMandatoryEInvoice && (
          <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-[13px] font-semibold text-amber-900">
            Lưu ý: Doanh thu ≥ 1 tỷ/năm bắt buộc sử dụng hóa đơn điện tử có mã hoặc từ máy tính tiền.
          </p>
        )}
      </div>

      <p className="mt-3 text-[13px] leading-5 text-slate-600">
        Căn cứ: {HKD_RULES_2026.annualExemptThreshold.source}. Hộ kinh doanh ≤ 500 triệu/năm vẫn thực hiện thông báo doanh thu năm chậm nhất 31/01 năm sau.
      </p>
    </div>
  )
}
