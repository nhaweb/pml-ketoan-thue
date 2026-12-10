# Báo Cáo Bàn Giao — An Tín Tax v2

Ngày bàn giao: 10/12/2026

## 1. Hạng mục đã hoàn thành (F1 – F12)
- **Tài liệu & Design System:**
  - `docs/PRD-an-tin-tax-v2.md`, `docs/AUDIT.md`, `docs/ASSUMPTIONS.md`, `.env.example`
  - `design-system/MASTER.md`, `design-system/pages/portal.md`, `design-system/pages/tools.md`
- **F1 — Engine thuế & lịch nộp (`lib/tax/`):**
  - `rules.ts`, `pit.ts` (giảm trừ 15,5 triệu / 6,2 triệu từ 2026, biểu 5 bậc), `cit.ts`, `vat.ts`, `hkd.ts` (ngưỡng 500 triệu/năm từ 2026), `holidays.ts`, `deadlines.ts`, `ics.ts`
  - `lib/pricing/estimate.ts` (khóa bằng snapshot test `tests/unit/pricing.test.ts`)
- **F2 — Tầng nội dung (`content/`):**
  - `services.ts`, `plans.ts`, `faq.ts`, `trust.ts` (có `publishConsent`), `articles.ts`
- **F4 & F5 — Lead Pipeline & Form (`lib/leads/`, `app/api/leads/route.ts`, `components/forms/lead-form.tsx`):**
  - Zod schema, rate limit, drivers (`log`, `resend`, `webhook`), che SĐT/email/MST trong log
  - `react-hook-form` + `zodResolver`, checkbox đồng ý bảo mật, phân loại đối tượng/liên hệ/khung giờ, nhận ngữ cảnh từ công cụ tính
- **F6 — Bộ công cụ tính (`components/tools/`):**
  - `FeeCalculator`, `PitCalculator`, `CitVatCalculator`, `HkdCalculator` (sau feature flag `FEATURE_HKD_ESTIMATE`), có `aria-live="polite"`, diễn giải từng bước, nút Đặt lại và Gửi kết quả cho chuyên viên
- **F7 – F11 — Các trang chuyên biệt:**
  - `/lich-thue` (lọc đối tượng, xuất `.ics`)
  - `/ho-kinh-doanh` (nội dung sau bỏ thuế khoán & ngưỡng 500 triệu/năm)
  - `/dich-vu/[slug]` (SSG 6 dịch vụ + JSON-LD `Service`)
  - `/cong-khach-hang`, `/cong-khach-hang/ho-so`, `/cong-khach-hang/ho-so/[id]` + `/api/portal/lookup`, `/api/portal/tickets` (`DemoPortalRepository`)
  - `/tin-tuc`, `/tin-tuc/[slug]`, `/chinh-sach-bao-mat`, `/dieu-khoan-su-dung`, `/not-found`
- **F12 — SEO & Mobile UX:**
  - `app/sitemap.ts`, `app/robots.ts`, `lib/analytics.ts`, giữ nguyên 11 anchor trang chủ, `MobileStickyCta` 56px tự ẩn khi form hiển thị hoặc focus

## 2. Danh sách hằng số `verified: false`
- `PIT_RULES_2026.brackets5` (`lib/tax/rules.ts`): Ngưỡng chi tiết từng bậc trong biểu 5 bậc 2026 (10tr / 30tr / 60tr / 100tr) cần đối chiếu văn bản hướng dẫn chính thức.
- `PIT_RULES_2026.healthEduExtraDeduction` (`lib/tax/rules.ts`): Khoản giảm trừ y tế/giáo dục bổ sung (`FEATURE_HEALTH_EDU_DEDUCTION=false`).
- `HKD_RULES_2026.sectorRates` (`lib/tax/rules.ts`): Tỷ lệ GTGT/TNCN áp dụng trên phần doanh thu vượt 500 triệu/năm cho Hộ kinh doanh (`FEATURE_HKD_ESTIMATE=false` mặc định).
- `LUNAR_HOLIDAYS_2026` (`lib/tax/holidays.ts`): Ngày nghỉ lễ âm lịch thay đổi theo từng năm.
- `hkd-periodic-2026` (`lib/tax/deadlines.ts`): Mốc kê khai định kỳ chi tiết cho HKD từ 2026.

## 3. Kết quả kiểm thử (chạy sau lần sửa cuối)
- `pnpm typecheck` (`tsc --noEmit`): Đạt (0 lỗi)
- `pnpm test` (`vitest run`): 3/3 file test, 12/12 test cases đạt
- `pnpm build` (`next build`): Thành công, toàn bộ 25 route tĩnh/SSG/động và API route biên dịch hợp lệ

## 4. Hạng mục chưa thực hiện (ngoài phạm vi Phase 1 / cần môi trường trình duyệt)
- Chưa chạy Lighthouse / Playwright E2E trên browser thật trong lượt này; cần đo Lighthouse mobile trên bản deploy Vercel để xác nhận điểm >= 90.
