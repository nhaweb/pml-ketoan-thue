# An Tín Tax — Website Dịch Vụ Kế Toán Thuế

Website giới thiệu dịch vụ kế toán thuế, bộ công cụ ước tính (phí kế toán, thuế TNCN 2026, TNDN, GTGT), lịch nộp tờ khai (`.ics`) và hệ thống thu lead cho **An Tín Tax**.

## 1. Cài đặt & Chạy Local

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Kiểm tra chất lượng trước khi deploy:

```bash
pnpm typecheck
pnpm test
pnpm build
```

> Lưu ý: `pnpm build` tự động chạy `node scripts/check-placeholders.mjs` (`prebuild`) để liệt kê các hằng số đang gắn `verified: false` (chỉ cảnh báo, không chặn build).

## 2. Biến Môi Trường (`.env.example`)

| Biến | Mô tả |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Domain production (VD: `https://thue-hub.vercel.app`) — bắt buộc để tạo `og:image`, `canonical`, `sitemap.xml` tuyệt đối |
| `RESEND_API_KEY` | API key Resend để gửi email thông báo lead & email xác nhận khách |
| `LEAD_NOTIFY_EMAIL_TO` | Email nhận thông báo lead mới |
| `LEAD_NOTIFY_EMAIL_FROM` | Email gửi đi (đã verify domain trên Resend) |
| `LEAD_WEBHOOK_URL` | Webhook URL (Google Apps Script / Make / Zapier → Google Sheet) |
| `TELEGRAM_BOT_TOKEN` | Token bot Telegram nhận thông báo lead |
| `TELEGRAM_CHAT_ID` | Chat ID nhóm/kênh Telegram |
| `NEXT_PUBLIC_GA_ID` | Mã đo lường GA4 (chỉ nạp khi người dùng đồng ý cookie) |
| `PORTAL_MODE` | Chế độ cổng khách hàng (`demo`) |
| `PORTAL_SESSION_SECRET` | Khóa ký HMAC cho phiên demo |
| `FEATURE_HKD_ESTIMATE` | Bật/tắt công cụ tính thuế Hộ kinh doanh (`false` mặc định) |

## 3. Cách Chỉnh Sửa Nội Dung (Không cần sửa JSX)

- **Thông tin công ty, hotline, Zalo, MST, địa chỉ:** sửa một nơi tại `content/site.ts`.
- **Dịch vụ & quy trình:** `content/services.ts`.
- **Bảng giá, gói dịch vụ, phụ phí:** `content/pricing.ts` và `content/plans.ts`.
- **Giới thiệu & đội ngũ:** `content/about.ts`.
- **Cam kết dịch vụ:** `content/commitments.ts`.
- **Testimonial / Case study:** `content/proof.ts` (chỉ hiển thị ở production khi `verified: true`).
- **Câu hỏi thường gặp (FAQ):** `content/faq.ts`.
- **Bài viết:** `content/articles.ts`.
- **Chính sách bảo mật:** `content/legal/privacy.ts`.
- **Hằng số thuế & hạn nộp:** `lib/tax/rules.ts` và `lib/tax/deadlines.ts`.

## 4. Lưu Ý Vận Hành & Deploy Vercel

- **Lead pipeline (`POST /api/leads`):**
  - Ở môi trường dev (`NODE_ENV !== 'production'`) khi chưa cấu hình sink, form chạy chế độ `dev-log` (che SĐT trong console).
  - Ở **production**, bắt buộc cấu hình ít nhất 1 sink (`EmailSink`, `WebhookSink`, hoặc `TelegramSink`); nếu không có sink nào hoạt động, API trả `503` và hiển thị gợi ý gọi hotline/Zalo (không báo thành công giả).
  - API có rate-limit in-memory (`5 request / 10 phút / IP-hash`); khuyến nghị bật thêm Vercel Firewall rate-limit rule cho `/api/leads` ở production.
- **Redeploy Production:** Sau khi merge lên `main`, thực hiện redeploy production trên Vercel và kiểm tra smoke test các route (`/`, `/bang-gia`, `/lien-he`, `/ve-chung-toi`, `/cam-ket`, `/ho-kinh-doanh`, `/lich-thue`, `/tin-tuc`, `/robots.txt`, `/sitemap.xml`).

## 5. Kiểm Thử Thủ Công API Lead (`curl`)

```bash
curl -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Nguyen Minh Anh","phone":"0901234567","service":"ke-toan-tron-goi","consent":true,"source":{"page":"/"}}'
```

## 6. Danh Sách Placeholder Chờ Chủ Site Xác Nhận (`verified: false`)

- `content/site.ts`: tên pháp nhân, MST, số giấy phép đại lý thuế (`license.show`), địa chỉ + link map embed, hotline thật, Zalo OA/số Zalo thật, email domain thật.
- `content/about.ts`: năm kinh nghiệm, danh sách nhân sự + ảnh + chứng chỉ hành nghề.
- `content/pricing.ts`: bảng giá chi tiết theo số chứng từ/ngành, phụ phí nhân sự/FDI, giá dịch vụ lẻ.
- `content/proof.ts`: case study và nhận xét khách hàng thật.
- `content/commitments.ts`: điều khoản bồi thường cụ thể (nếu có).
- `content/legal/privacy.ts`: thời hạn lưu trữ dữ liệu tư vấn và rà soát pháp lý NĐ 13/2023/NĐ-CP.
- `lib/tax/rules.ts` & `lib/tax/deadlines.ts`: ngưỡng chi tiết biểu 5 bậc TNCN 2026, tỷ lệ thuế HKD trên phần vượt 500 triệu/năm, ngày lễ âm lịch hằng năm.
