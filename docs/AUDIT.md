# Audit Repo Hiện Có — An Tín Tax

Ngày audit: 10/12/2026

## 1. Tổng quan công nghệ & cấu trúc hiện tại
- **Framework:** Next.js `16.4.6` (App Router, Turbopack), React `19`, TypeScript `5.7.3`, Tailwind CSS v4 (`@tailwindcss/postcss`), `shadcn` + `@base-ui/react`, `lucide-react`.
- **Package manager:** `pnpm` (`pnpm@12.3.4`).
- **Tệp nguồn hiện có:**
  - `app/layout.tsx`: Metadata API, `Be_Vietnam_Pro` + `Noto_Sans`, `@vercel/analytics/next`.
  - `app/globals.css`: Token màu light mode (`--background`, `--foreground`, `--primary`, v.v.), `.eyebrow`, `.form-input`, `.site-header`, smooth scroll.
  - `app/page.tsx`: JSON-LD `AccountingService`, render `<TaxSite />`.
  - `app/actions/leads.ts`: Server Action `submitLead` cơ bản.
  - `app/opengraph-image.tsx`: Dynamic OG image.
  - `components/tax-site.tsx`: Toàn bộ landing page một trang (~1.200 dòng) gồm Header, LeadForm, HeroSection, ProofSection, ServiceTabs, FeeCalculator, TaxCalculator (TNCN cũ 11tr/4.4tr, 7 bậc), CitVatCalculator, ClientPortalLookup, PricingTable, ProcessAndFaq, Footer, AiChatWidget.
  - `components/ui/button.tsx`: Component shadcn/ui.
  - `lib/site-config.ts`: Thông tin pháp nhân/liên hệ tập trung.
  - `lib/utils.ts`: Helper `cn`.

## 2. Ánh xạ cấu trúc hiện tại → cấu trúc đích (Mục 3.2)
| Hiện tại | Đích (v2) | Ghi chú |
|---|---|---|
| `components/tax-site.tsx` (monolith) | `components/sections/*`, `components/tools/*`, `components/forms/*`, `components/portal/*` | Tách module, giữ nguyên 11 anchor trên `/` |
| `app/actions/leads.ts` | `lib/leads/*` + `app/api/leads/route.ts` | Nâng cấp Zod, drivers (`log`, `resend`, `webhook`), rate limit |
| Tính thuế inline trong `tax-site.tsx` | `lib/tax/*` (`rules.ts`, `pit.ts`, `cit.ts`, `vat.ts`, `hkd.ts`, `deadlines.ts`, `holidays.ts`, `ics.ts`) | Một nguồn sự thật cho mọi hằng số |
| Copy/dịch vụ/gói/FAQ inline | `content/services.ts`, `content/plans.ts`, `content/faq.ts`, `content/trust.ts`, `content/articles.ts` | Bổ sung `publishConsent` cho trust |
| Không có test runner | `vitest` + `tests/unit/` | Khóa snapshot `FeeCalculator` trước khi refactor |
| Chỉ có `/` | Thêm `/dich-vu/[slug]`, `/ho-kinh-doanh`, `/lich-thue`, `/tin-tuc`, `/tin-tuc/[slug]`, `/cong-khach-hang/*`, `/chinh-sach-bao-mat`, `/dieu-khoan-su-dung` | Kèm `sitemap.ts`, `robots.ts`, `not-found.tsx` |

## 3. Khoảng trống so với PRD v2
1. Công cụ TNCN đang dùng mức giảm trừ cũ (11tr / 4,4tr) và biểu 7 bậc; cần cập nhật sang 15,5tr / 6,2tr và biểu 5 bậc (2026).
2. Thiếu hoàn toàn nội dung & công cụ cho Hộ kinh doanh (ngưỡng 500tr/năm từ 2026).
3. Form lead chưa dùng `react-hook-form` + `zod`, thiếu `consent`, thiếu phân loại đối tượng/ngành/khung giờ gọi lại, chưa có driver `log`/`resend`/`webhook`.
4. Cổng khách hàng mới chỉ là preview tĩnh, chưa có repository interface và các trang `/cong-khach-hang/*`.
5. Thiếu unit test, `.env.example`, `sitemap.ts`, `robots.ts`, `design-system/MASTER.md`.
