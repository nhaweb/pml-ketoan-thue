# An Tín Tax v2 — PRD & Implementation Spec

Dành cho Antigravity (AI coding agent) · triển khai một lượt · Soạn bởi PO/BA · 10/12/2026 · v1.0

## 0. Đọc trước: cách chạy

Lưu file này vào repo tại `docs/PRD-an-tin-tax-v2.md`, rồi giao cho agent prompt sau:

1. Audit repo hiện có (Next.js, sinh từ v0), ghi `docs/AUDIT.md`.
2. Dùng skill `ui-ux-pro-max` để sinh design system theo mục 4, lưu `design-system/MASTER.md`.
3. Triển khai lần lượt F1 đến F12 (mục 6). Sau mỗi tính năng chạy typecheck, lint, test; sửa xong mới sang tính năng kế tiếp.
4. Chạy checklist mục 9, ghi `docs/DELIVERY.md` (đã làm, chưa làm, giả định, danh sách hằng số `verified:false`).

Thứ tự ưu tiên khi có mâu thuẫn: (1) Nguyên tắc bất biến ở mục 2, (2) Acceptance criteria (AC) của từng tính năng, (3) gợi ý giao diện.

---

## 1. Bối cảnh và mục tiêu

### 1.1 Hiện trạng
Landing page một trang (`https://thue-hub.vercel.app`), tiếng Việt, Next.js trên Vercel, sinh từ v0. Các khối hiện có: hero + form báo giá; năng lực + testimonial; dịch vụ; công cụ (ước tính phí, tính TNCN, ước tính TNDN/GTGT); xem trước cổng khách hàng (demo); bảng giá 3 gói (Khởi nghiệp 500.000đ, Doanh nghiệp tiêu chuẩn 1.200.000đ, Kế toán trưởng 3.500.000đ mỗi tháng); quy trình 4 bước; lịch thuế + tải checklist `.txt`; FAQ; footer.

Các anchor hiện có phải giữ nguyên:
`#top` `#services` `#pricing` `#tools` `#portal` `#guide` `#faq` `#contact` `#bao-gia` `#chinh-sach-bao-mat` `#dieu-khoan-su-dung`.

### 1.2 Vấn đề cần giải quyết
1. Công cụ TNCN dùng giảm trừ cũ (11 triệu và 4,4 triệu) cùng biểu 7 bậc. Chính sách hiện hành: 15,5 triệu và 6,2 triệu từ kỳ tính thuế 2026, biểu 5 bậc (5%, 15%, 25%, 30%, 35%).
2. Chưa có nội dung và công cụ cho hộ kinh doanh sau khi bỏ thuế khoán (ngưỡng miễn thuế 500 triệu đồng/năm từ 2026).
3. Lịch thuế quá gọn, không cá nhân hóa, chỉ tải `.txt`.
4. Form lead thiếu đồng ý xử lý dữ liệu, thiếu trường phân loại, không đặt lịch gọi lại, chưa có luồng xử lý sau khi gửi.
5. Cổng khách hàng chỉ là bản xem trước tĩnh; danh mục dịch vụ, bảng giá, FAQ, pháp lý, nội dung SEO còn sơ sài.

### 1.3 Mục tiêu v2 (đo được)
- 100% test của engine thuế đạt; không còn con số thuế hardcode ngoài `lib/tax/`.
- Lighthouse mobile từ 90 trở lên (Performance, Accessibility, SEO, Best Practices) trên trang `/`.
- Form lead chạy end-to-end ở chế độ `log` (không cần khóa ngoài) và ở chế độ `resend` hoặc `webhook` khi có biến môi trường.
- Mọi trang mới có metadata, canonical, JSON-LD phù hợp và nằm trong sitemap.

### 1.4 Ngoài phạm vi (Phase 2)
Đăng nhập thật (OTP/OAuth), lưu file thật, thanh toán online, ký hợp đồng điện tử, đồng bộ dữ liệu từ cơ quan thuế, chat realtime, đa ngôn ngữ. Phase 1 phải có lớp trừu tượng (repository interface) để cắm Phase 2 mà không viết lại giao diện.

---

## 2. Nguyên tắc bất biến

1. **Một nguồn sự thật cho số liệu thuế.** Mọi hằng số (mức giảm trừ, thuế suất, ngưỡng, hạn nộp) nằm trong `lib/tax/rules.ts` và `lib/tax/deadlines.ts`. Giao diện chỉ import, không hardcode.
2. **Không bịa pháp lý.** Hằng số chưa được xác minh phải có `verified: false`. Tính năng phụ thuộc hằng số đó hoặc mặc định tắt bằng feature flag, hoặc để người dùng tự chọn giá trị. Không tự suy ra số mới.
3. Mỗi công cụ tính hiển thị căn cứ pháp lý, dòng “Cập nhật: dd/mm/yyyy” và disclaimer “ước tính tham khảo”.
4. **Không phá cái đang chạy.** Giữ copy, anchor, hành vi công cụ ước tính phí hiện có (khóa bằng test snapshot trước khi refactor).
5. **Nội dung phải có thật.** Testimonial và case study giữ nguyên nhưng thêm cờ `publishConsent: boolean` trong `content/`. Thẻ nào `false` thì không render ở production.
6. **Dependency gọn.** Chỉ thêm: `zod`, `react-hook-form`, `@hookform/resolvers`, `date-fns`, `vitest`, `@testing-library/react`, `@playwright/test` (tùy chọn), `resend` (tùy chọn), `@next/mdx` hoặc `next-mdx-remote`. Không thêm thư viện UI mới nếu repo đã có `shadcn/ui`.
7. **Ngôn ngữ.** Giao diện tiếng Việt (`vi-VN`). Định danh trong code bằng tiếng Anh.
8. **Dữ liệu cá nhân.** Không log đầy đủ MST, số điện thoại, email ở production. Chế độ log chỉ dùng khi `NODE_ENV` khác `production`, hoặc che số điện thoại (ví dụ `090****123`).

---

## 3. Kiến trúc kỹ thuật

### 3.1 Stack
Next.js App Router (giữ phiên bản của repo), TypeScript strict, Tailwind, shadcn/ui, lucide-react, vitest. Server Components là mặc định; Client Components cho công cụ tính và form.

### 3.2 Cấu trúc thư mục đích
`app/`, `components/ui/`, `components/sections/`, `components/tools/`, `components/portal/`, `components/forms/`, `lib/tax/`, `lib/pricing/`, `lib/leads/`, `lib/portal/`, `content/`, `design-system/`, `tests/unit/`, `docs/`.

---

## 4. Design system và UX (dùng skill `ui-ux-pro-max`)

- Lưu `design-system/MASTER.md` và `design-system/pages/<trang>.md`.
- Ràng buộc PO: giữ wordmark `an tín.`, giữ light theme mặc định, giữ màu thương hiệu `#0B2545` / `#0F766E`, font `Be Vietnam Pro`, tiếng Việt, mobile-first, `tabular-nums`, `lucide-react` stroke `1.75`, không emoji làm icon, WCAG 2.2 AA, vùng chạm >= `44×44px`.

---

## 5. Mô hình dữ liệu (TypeScript)

Xem định nghĩa `ServiceKey`, `Lead`, `Plan`, `Service`, `Deadline`, `CaseStatus`, `PortalCase` trong codebase (`lib/types.ts` / các module tương ứng).

---

## 6. Danh sách tính năng (F1 – F12) *(bổ sung hoàn thiện spec)*

- **F1 — Engine thuế & lịch nộp (`lib/tax/`):** `rules.ts`, `pit.ts` (giảm trừ 15,5tr / 6,2tr, biểu 5 bậc 2026), `cit.ts`, `vat.ts`, `hkd.ts` (ngưỡng 500tr/năm từ 2026, mặc định tắt bằng `FEATURE_HKD_ESTIMATE` với các thuế suất chưa xác minh `verified: false`), `deadlines.ts`, `holidays.ts`, `ics.ts`, kèm unit test `vitest` và snapshot test cho `lib/pricing/estimate.ts`.
- **F2 — Tầng nội dung & dữ liệu (`content/`):** `services.ts`, `plans.ts`, `faq.ts`, `trust.ts` (có `publishConsent: boolean`), `articles.ts` (bài viết chuyên sâu thuế/HKD).
- **F3 — Design System & Biến môi trường:** `design-system/MASTER.md`, `design-system/pages/portal.md`, `design-system/pages/tools.md`, `.env.example`.
- **F4 — Lead Backend (`lib/leads/`, `app/api/leads/route.ts`):** Zod schema, rate-limit, drivers (`log`, `resend`, `webhook`), che SĐT/MST/email khi log.
- **F5 — Form Lead nâng cấp (`components/forms/lead-form.tsx`):** `react-hook-form` + `zodResolver`, phân loại đối tượng/ngành, khung giờ gọi lại, checkbox đồng ý xử lý dữ liệu (`consent: true`), định dạng `vi-VN`, chặn gửi đôi, nhận ngữ cảnh từ công cụ tính.
- **F6 — Bộ công cụ tính nâng cấp (`components/tools/`):** Bố cục 2 cột desktop / 1 cột mobile, `aria-live="polite"`, bảng diễn giải từng bước, nút "Đặt lại" và "Gửi kết quả cho chuyên viên", căn cứ pháp lý, ngày cập nhật, disclaimer.
- **F7 — Trang Lịch thuế cá nhân hóa (`/lich-thue`):** Lọc theo loại hình (`dn-thang`, `dn-quy`, `hkd`, `to-chuc-tra-thu-nhap`, `ca-nhan`), tính ngày làm việc kế tiếp nếu trùng cuối tuần/lễ, xuất file `.ics`.
- **F8 — Trang Hộ kinh doanh (`/ho-kinh-doanh`):** Nội dung chuyển đổi sau bỏ thuế khoán, ngưỡng 500 triệu/năm từ 2026, lộ trình lên doanh nghiệp, công cụ ước tính (tuân thủ feature flag).
- **F9 — Trang Chi tiết dịch vụ SSG (`/dich-vu/[slug]`):** Render tĩnh 6 dịch vụ từ `content/services.ts`, hồ sơ cần chuẩn bị, quy trình, FAQ liên quan, JSON-LD `Service`.
- **F10 — Cổng khách hàng Demo (`/cong-khach-hang`, `/cong-khach-hang/ho-so`, `/cong-khach-hang/ho-so/[id]`):** Lớp trừu tượng `PortalRepository` + `DemoPortalRepository`, API `/api/portal/lookup` & `/api/portal/tickets`, ký session demo bằng HMAC khi có `PORTAL_SESSION_SECRET`.
- **F11 — Trang Tin tức (`/tin-tuc`, `/tin-tuc/[slug]`), Pháp lý (`/chinh-sach-bao-mat`, `/dieu-khoan-su-dung`) & `not-found.tsx`.**
- **F12 — SEO, Sitemap, Robots, Analytics & Mobile Sticky CTA:** `app/sitemap.ts`, `app/robots.ts`, `lib/analytics.ts`, giữ toàn bộ 11 anchor trang chủ, thanh CTA cố định 56px trên mobile tự ẩn khi đang nhập form.

---

## 9. Checklist bàn giao *(bổ sung hoàn thiện spec)*

- [ ] `npx tsc --noEmit` đạt 0 lỗi
- [ ] `pnpm test` (`vitest`) đạt 100%
- [ ] `pnpm build` thành công, mọi route SSG/SSR/API hợp lệ
- [ ] Không hardcode con số thuế ngoài `lib/tax/`
- [ ] Hằng số chưa xác minh gắn `verified: false`
- [ ] Giữ nguyên 11 anchor trang chủ
- [ ] Ghi `docs/AUDIT.md`, `docs/ASSUMPTIONS.md`, `docs/DELIVERY.md`
