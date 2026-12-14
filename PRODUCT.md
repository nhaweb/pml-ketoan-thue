# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Khách hàng trọng tâm:** Doanh nghiệp nhỏ và vừa (SME) và Hộ kinh doanh tại TP. Hồ Chí Minh và toàn quốc (chủ doanh nghiệp, người sáng lập, chủ hộ kinh doanh cần lập/chuyển đổi doanh nghiệp, kê khai thuế định kỳ, hóa đơn điện tử hoặc rà soát sổ sách).
- **Nhóm phụ:** Cá nhân có thu nhập từ tiền lương, tiền công sử dụng công cụ tính nhanh thuế TNCN và tra cứu dịch vụ quyết toán thuế TNCN cá nhân.

## Product Purpose
- Chuyển đổi khách truy cập thành yêu cầu tư vấn (lead) chất lượng thông qua form báo giá, Hotline và Zalo.
- Giúp khách hàng tự ước tính trước chi phí kế toán, nghĩa vụ thuế (TNCN 2026, TNDN, GTGT, Hộ kinh doanh) và lịch nộp tờ khai trước khi trao đổi với chuyên viên.
- Thành công được đo bằng: form lead gửi được tới kênh tiếp nhận thật (email/webhook/Telegram), thông tin pháp lý/số liệu thuế chính xác theo quy định hiện hành, và trải nghiệm mobile-first không lỗi.

## Positioning
- **Minh bạch từ con số đầu tiên:** Công cụ tự ước tính phí kế toán đồng bộ 1-1 với bảng giá theo số chứng từ và ngành nghề, công cụ tính thuế bám sát văn bản pháp luật (Luật TNCN 109/2025/QH15, Luật TNDN 67/2025/QH15, NĐ 68/2026/NĐ-CP, Luật QLT 108/2025/QH15 & NĐ 252/2026/NĐ-CP), và phạm vi công việc hợp đồng rõ ràng.

## Operating Context
- Khách hàng thường truy cập từ điện thoại (360–390px) hoặc máy tính văn phòng (1024–1440px), chia sẻ link qua Zalo/Facebook, và đối chiếu mức phí trước khi liên hệ.
- Môi trường vận hành: Next.js App Router trên Vercel (`vi-VN`, múi giờ `Asia/Ho_Chi_Minh`), dữ liệu tập trung tại `content/*.ts` và `lib/tax/*.ts`.

## Capabilities and Constraints
- **Đã có (Phase 1):** Landing page (`/`), Bảng giá (`/bang-gia`), 9 trang chi tiết dịch vụ SSG (`/dich-vu/[slug]`), Hộ kinh doanh (`/ho-kinh-doanh`), Lịch thuế cá nhân hóa xuất `.ics` (`/lich-thue`), Tin tức (`/tin-tuc`), Giới thiệu (`/ve-chung-toi`), Cam kết (`/cam-ket`), Liên hệ (`/lien-he`), Pháp lý theo Luật BVDLCN 91/2025/QH15 (`/chinh-sach-bao-mat`, `/dieu-khoan-su-dung`), Cổng khách hàng bản xem trước (`/cong-khach-hang`).
- **Ràng buộc dữ liệu & pháp lý:** Không tự bịa thông tin pháp nhân, MST, giấy phép, testimonial hoặc số liệu thuế. Các giá trị chưa xác thực gắn `verified: false` và ẩn khỏi giao diện production (`site.taxCode.show: false`, `site.license.show: false`, `proofData` ẩn khi chưa `verified: true`).
- **Ngoài phạm vi Phase 1 (Phase 2):** Đăng nhập thật, upload chứng từ thật, thanh toán online, CRM/DB quản trị lead, đồng bộ dữ liệu cơ quan thuế.
- **Chưa chốt (chờ chủ site xác nhận):** MST thật, số GCN đại lý thuế (hoặc xác nhận không hiển thị), hotline/Zalo/email domain thật, địa chỉ chính thức, kênh nhận lead production (`RESEND_API_KEY` / `LEAD_WEBHOOK_URL` / `TELEGRAM_BOT_TOKEN`), bảng giá chính thức theo chứng từ, đội ngũ/testimonial thật.

## Brand Commitments
- **Thương hiệu:** PML Tax (`pml.`), pháp nhân dự kiến *Công ty TNHH Tư vấn Thuế & Kế toán PML* (chờ xác nhận chính thức).
- **Giọng điệu & ngôn ngữ:** Tiếng Việt chuẩn mực, trung thực, rõ ràng, chuyên nghiệp; không khẳng định quá mức hoặc giả lập số liệu uy tín.
- **Tài sản hình ảnh hiện có:** `public/images/hero-advisory.jpg`, `public/images/tax-audit.jpg`, `public/images/hkd-retail.jpg`, `public/images/accounting-desk.png`.

## Evidence on Hand
- Các công cụ tính thuế được kiểm chứng bằng unit test (`tests/unit/tax.test.ts`, `tests/unit/pricing.test.ts`, `tests/unit/leads-portal.test.ts`).
- Testimonial và case study trong `content/proof.ts` đang gắn `verified: false` (`isIllustrative: true`) và tự động ẩn ở môi trường production cho tới khi có xác nhận thật từ khách hàng.

## Product Principles
1. **Một nguồn sự thật:** Mọi hằng số thuế nằm trong `lib/tax/rules.ts` và `lib/tax/deadlines.ts`; nội dung/giá nằm trong `content/*.ts`.
2. **Không thành công giả, không uy tín giả:** Form chỉ báo thành công khi sink thật xác nhận; dữ liệu chưa xác thực không hiển thị công khai ở production.
3. **Minh bạch và có căn cứ:** Mọi công cụ tính hiển thị căn cứ pháp lý, ngày cập nhật và lưu ý tham khảo.
4. **Ưu tiên thiết bị di động:** Thao tác thoải mái trên màn hình 360–390px, không tràn ngang, ô nhập ≥ 16px, nút chạm ≥ 44px.

## Accessibility & Inclusion
- Tuân thủ WCAG 2.2 AA, tương phản tối thiểu 4,5:1, focus ring rõ ràng, tôn trọng `prefers-reduced-motion: reduce`, vùng chạm tối thiểu 44×44px, thông báo lỗi form tiếng Việt gắn `role="alert"` và `aria-describedby`.
