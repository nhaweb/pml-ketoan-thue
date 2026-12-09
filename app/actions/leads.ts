"use server"

export type LeadFieldErrors = Partial<Record<"name" | "phone" | "need", string>>

export interface LeadSubmissionResult {
  ok: boolean
  message: string
  errors?: LeadFieldErrors
}

const PHONE_RE = /^[0-9+().\s-]{9,16}$/

export async function submitLead(formData: FormData): Promise<LeadSubmissionResult> {
  const name = String(formData.get("name") ?? "").trim()
  const phone = String(formData.get("phone") ?? "").trim()
  const company = String(formData.get("company") ?? "").trim()
  const need = String(formData.get("need") ?? "").trim()

  const errors: LeadFieldErrors = {}
  if (!name) {
    errors.name = "Vui lòng nhập họ và tên."
  }

  const digitsOnly = phone.replace(/\D/g, "")
  if (!phone) {
    errors.phone = "Vui lòng nhập số điện thoại hoặc Zalo."
  } else if (!PHONE_RE.test(phone) || digitsOnly.length < 9 || digitsOnly.length > 12) {
    errors.phone = "Số điện thoại chưa đúng định dạng (9–12 chữ số)."
  }

  if (!need) {
    errors.need = "Vui lòng chọn nhu cầu dịch vụ."
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: "Vui lòng kiểm tra lại các thông tin bắt buộc.",
      errors,
    }
  }

  // Log validated lead payload on the server; replace with CRM/email webhook in production.
  console.info("[AnTinTax][Lead]", {
    name,
    phone,
    company: company || "(chưa cung cấp)",
    need,
    receivedAt: new Date().toISOString(),
  })

  return {
    ok: true,
    message: "Đã tiếp nhận yêu cầu tư vấn. Chuyên viên An Tín Tax sẽ liên hệ trong giờ làm việc (Thứ 2–Thứ 6, 08:00–17:30).",
  }
}
