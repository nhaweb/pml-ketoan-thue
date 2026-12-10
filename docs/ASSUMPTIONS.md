# Giả định & Quyết định triển khai (Assumptions)

Ngày ghi: 10/12/2026

1. **Hoàn thiện Mục 6–9 của PRD:** Tài liệu gốc được cung cấp từ Mục 0 đến hết Mục 5; theo yêu cầu của người dùng, Mục 6 (F1–F12) và Mục 9 (Checklist) được thiết kế bổ sung bám sát Mục 1–5 và lưu vào `docs/PRD-an-tin-tax-v2.md`.
2. **Design System (Ràng buộc PO vs `ui-ux-pro-max`):**
   - Skill `ui-ux-pro-max` trả về style *Dark Mode (OLED)* khi có từ khóa `dashboard`.
   - Theo Mục 4.1.5 (ràng buộc của PO có độ ưu tiên cao hơn): giữ **light theme mặc định**, wordmark **`an tín.`**, màu thương hiệu `#0B2545` (navy) và `#0F766E` (teal) đã định nghĩa trong `app/globals.css`, font `Be Vietnam Pro` + `Noto Sans`, tiếng Việt, mobile-first.
3. **Hằng số thuế & cờ `verified`:**
   - **TNCN 2026:** Giảm trừ bản thân `15.500.000đ/tháng`, người phụ thuộc `6.200.000đ/tháng`, biểu lũy tiến 5 bậc (`5%`, `15%`, `25%`, `30%`, `35%`) theo dữ liệu PRD mục 1.2 (`verified: true` theo spec dự án). Các ngưỡng thu nhập tính thuế chi tiết của biểu 5 bậc (10tr / 30tr / 60tr / 100tr) và mức giảm trừ y tế/giáo dục bổ sung (`FEATURE_HEALTH_EDU_DEDUCTION`) được gắn `verified: false` để minh bạch và có thể cập nhật tập trung tại `lib/tax/rules.ts`.
   - **Hộ kinh doanh (HKD) 2026:** Ngưỡng miễn thuế `500.000.000đ/năm` được ghi nhận theo PRD mục 1.2 (`verified: true` theo spec dự án). Tỷ lệ thuế GTGT/TNCN theo nhóm ngành trên phần doanh thu vượt ngưỡng gắn `verified: false` và công cụ ước tính HKD nằm sau feature flag `FEATURE_HKD_ESTIMATE` (mặc định `false`, hoặc cho phép người dùng tự chọn tỷ lệ tham khảo).
   - **Lịch thuế & ngày lễ:** Các ngày lễ cố định Việt Nam (01/01, 30/04, 01/05, 02/09) được đưa vào `lib/tax/holidays.ts`; ngày lễ âm lịch (Tết Nguyên Đán, Giỗ Tổ Hùng Vương) gắn `verified: false` theo từng năm và có ghi chú trong lịch thuế.
4. **Bài viết `/tin-tuc`:** Thay vì thêm runtime MDX compiler nặng, sử dụng dữ liệu cấu trúc TypeScript trong `content/articles.ts` (giữ dependency gọn theo Mục 2.6, hỗ trợ SSG đầy đủ và dễ chuyển sang `.mdx` ở Phase 2).
5. **Môi trường test:** Cài đặt `vitest` (và `zod`, `react-hook-form`, `@hookform/resolvers`, `date-fns`) để kiểm thử toàn bộ engine thuế, định giá, lịch thuế, lead schema và portal repository.
