# SPEC v0.1 — An Tín Tax: hoàn thiện website kế toán thuế (MVP lead-gen)

> Soạn bởi BA cho Antigravity · 2026-12-10 · Tiếng Việt cho nội dung UI; code/identifier bằng tiếng Anh.
> Audit chi tiết: `audit-2026-12-10.md`.

---

## 0. PROMPT CHO ANTIGRAVITY (copy-paste)

```
Bạn là senior full-stack dev. Repo là website "An Tín Tax" (kế toán thuế, tiếng Việt) dùng Next.js 16 (App Router, Turbopack) + React 19 + TypeScript + Tailwind + react-hook-form + zod v4 + lucide-react, sinh từ v0.app, deploy Vercel (pnpm).
Hãy ĐỌC repo trước (components/tax-site.tsx, components/tools/calculators.tsx, components/portal/portal-preview.tsx, lib/tax/rules.ts, lib/format.ts, lib/analytics.ts, app/api/leads, app/api/portal/lookup, app/sitemap.ts, app/robots.ts, app/layout.tsx), GIỮ nguyên thiết kế/branding hiện có và tái sử dụng component sẵn có.

Triển khai theo SPEC bên dưới, theo thứ tự các mục MUST: M-01 → M-11. Mỗi mục xong thì chạy `pnpm lint`, `pnpm tsc --noEmit`, `pnpm build` và sửa lỗi trước khi sang mục tiếp theo. Chỉ làm SHOULD (S-xx) khi toàn bộ MUST đã xong và build xanh. KHÔNG làm mục LATER.

Quy tắc bắt buộc:
1. Mọi nội dung có thể đổi (hotline, Zalo, email, MST, địa chỉ, giá, đội ngũ, testimonial, FAQ, bài viết, mốc lịch thuế, hệ số tính thuế/BHXH) phải nằm trong FILE DỮ LIỆU: `content/*.ts` hoặc `lib/**/rules.ts`, KHÔNG hard-code trong JSX. Component chỉ render dữ liệu.
2. Mọi giá trị chưa được chủ site xác nhận phải đặt trong `content/site.ts` với cờ `verified: false` + comment `// TODO(Nhat): ...`; KHÔNG tự bịa số liệu thật (hotline, MST, giấy phép, giá, tên khách hàng, chứng chỉ). Dùng giá trị đang có làm placeholder rõ ràng. Build phải in cảnh báo (script `scripts/check-placeholders.ts`) liệt kê các mục verified:false nhưng KHÔNG làm fail build.
3. KHÔNG hiển thị thành công giả: form chỉ báo "đã gửi" khi server xác nhận đã chuyển lead tới ít nhất 1 kênh nhận (email / webhook / Telegram). Nếu thất bại → hiện lỗi + gợi ý gọi hotline/Zalo. Không lưu hoặc log đầy đủ SĐT/email/MST ở production (mask).
4. Không thêm auth, DB, thanh toán, cổng khách hàng thật (xem mục LATER).
5. Mobile-first (kiểm tra 360px, 390px, 768px, 1280px), a11y (label, focus ring, contrast AA, nút ≥44px), tiếng Việt có dấu chuẩn, định dạng tiền `1.250.000đ`, ngày `dd/MM/yyyy`, múi giờ Asia/Ho_Chi_Minh.
6. SEO: mỗi trang mới có `generateMetadata` (title, description, canonical, OG), được thêm vào sitemap; không hard-code domain — dùng `NEXT_PUBLIC_SITE_URL`.
7. Cuối cùng: cập nhật `README.md` (biến môi trường, cách chạy, cách sửa nội dung), tạo `.env.example`, và liệt kê trong PR: mục đã làm, mục chưa làm, các placeholder còn lại, ảnh chụp mobile của các trang mới.
```

---

## 1. Bối cảnh dự án

- Brand: **An Tín Tax** (Công ty TNHH Tư vấn Thuế & Kế toán An Tín — *tên/MST/giấy phép hiện là placeholder, cần chủ site xác nhận*). Thị trường: doanh nghiệp nhỏ/vừa + hộ kinh doanh + cá nhân tại TP.HCM / toàn quốc.
- Mục tiêu website: **thu lead** (gọi / Zalo / form báo giá) và tạo uy tín. Không có tài khoản người dùng ở giai đoạn này.
- Stack nhận diện từ HTML: Next.js 16.4.6, React 19.2, Tailwind, react-hook-form, zod v4, lucide-react, fonts Be Vietnam Pro + Noto Sans, `@vercel/analytics`, deploy dự kiến `thue-hub.vercel.app`.
- File/chunk đã nhận diện (từ source map): `components/tax-site.tsx` (home + layout chung), `components/tools/calculators.tsx` (estimator phí, TNCN, TNDN/GTGT, HKD), `components/portal/portal-preview.tsx` (demo cổng), `lib/tax/rules.ts` (PIT_RULES_2026, VAT_RULES, TAX_RULES_UPDATED_AT, HKD_RULES_2026), `lib/format.ts` (formatMoney, maskPhone, maskEmail), `lib/analytics.ts` (trackEvent → window.gtag), `app/api/leads` (POST, zod), `app/api/portal/lookup` (GET demo).
- Route hiện có: `/`, `/dich-vu/{ke-toan-tron-goi, thanh-lap-chuyen-doi, quyet-toan-hoan-thue, hoa-don-dien-tu, giai-the-tam-ngung, bhxh-bang-luong}`, `/ho-kinh-doanh`, `/lich-thue`, `/tin-tuc` (+3 bài), `/cong-khach-hang` (demo), `/chinh-sach-bao-mat`, `/dieu-khoan-su-dung`, `robots.txt`, `sitemap.xml`.
- Giá trị form hiện có (giữ): `service ∈ ke-toan-tron-goi | thanh-lap-chuyen-doi | quyet-toan-hoan-thue | hoa-don-dien-tu | giai-the-tam-ngung | khac`; thêm `bhxh-bang-luong` (xem M-01).

### Biến môi trường (tạo `.env.example`)
```
NEXT_PUBLIC_SITE_URL=https://thue-hub.vercel.app
# Lead sinks — cần >=1 cái trong production
RESEND_API_KEY=
LEAD_NOTIFY_EMAIL_TO=
LEAD_NOTIFY_EMAIL_FROM=
LEAD_WEBHOOK_URL=            # Google Apps Script / Make / Zapier -> ghi Google Sheet
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
NEXT_PUBLIC_GA_ID=           # GA4 (Should)
```

---

# PHẦN A — MUST (làm theo thứ tự)

## M-01 · Lead pipeline thật (không giả thành công)
**User story:** Là khách, khi gửi form tôi chắc chắn tư vấn viên nhận được yêu cầu; là chủ site, tôi nhận lead ngay qua email/Telegram/Sheet.

**Acceptance Criteria**
1. Tạo `lib/leads/sinks.ts` với interface `LeadSink { name: string; enabled(): boolean; send(lead: Lead): Promise<void> }` và 3 implementation: `EmailSink` (Resend REST `fetch`, không thêm SDK nếu không cần), `WebhookSink` (POST JSON tới `LEAD_WEBHOOK_URL`), `TelegramSink` (`sendMessage`, Markdown-escaped).
2. `POST /api/leads` flow: parse zod → chống spam → build `Lead` (`id` = `crypto.randomUUID()`, `createdAt` ISO, `userAgent`, `ip` hash) → gửi tới **tất cả sink enabled bằng `Promise.allSettled`** → nếu ≥1 thành công trả `200 {ok:true, id, message}`; nếu 0 sink enabled hoặc tất cả thất bại trả `503 {ok:false, message:"Chưa thể gửi yêu cầu lúc này. Vui lòng gọi {hotline} hoặc nhắn Zalo."}`.
3. Dev (`NODE_ENV!=='production'`) mà không có sink: ghi `console.info` lead đã **mask** và trả `ok:true, mode:"dev-log"`; UI hiện ruy-băng "Chế độ dev: chưa gửi tới kênh nào". Production không có sink → 503 như trên (KHÔNG success giả).
4. Spam: thêm field ẩn honeypot `website` (nếu có giá trị → trả `200 {ok:true}` nhưng không gửi); field `formStartedAt` (client set khi mount) → nếu submit < 3 giây → bỏ qua tương tự; rate-limit best-effort `5 request / 10 phút / IP-hash` (in-memory Map; ghi chú Vercel Firewall rule ở README).
5. Thêm giá trị `bhxh-bang-luong` vào enum service + option "BHXH & bảng lương" ở select; thêm trường `companySize` (select tuỳ chọn: "Chưa phát sinh", "1–10 chứng từ/tháng", "11–30", "31–50", "51–100", ">100") — dữ liệu từ `content/pricing.ts`.
6. Sau success: `router.push('/cam-on?ref=<id>')` (hoặc hiện panel inline nếu đang ở modal) ; trang `/cam-on`: noindex, nội dung "Chúng tôi đã nhận yêu cầu (mã #xxxx). Chuyên viên sẽ liên hệ trong giờ làm việc {workingHours}", nút gọi/Zalo, link về home; gọi `trackEvent('lead_submit', {service, page})` ở trang này (conversion URL).
7. Email xác nhận cho khách **chỉ gửi nếu khách có nhập email** (template ngắn, không chứa dữ liệu nhạy cảm).
8. Log production: chỉ `id`, `service`, `source.page`, SĐT mask (`090****678`); không log email/MST/ghi chú.
9. Unit test (vitest nếu repo có; nếu chưa có, bỏ qua test nhưng test thủ công bằng `curl` và ghi lệnh vào README): `{}` → 400 fieldErrors; payload hợp lệ + sink mock → 200; tất cả sink lỗi → 503; honeypot → 200 không gọi sink.

**Data shape**
```ts
type Lead = {
  id: string; createdAt: string;
  fullName: string; phone: string; email?: string; taxCodeOrCompany?: string;
  service: ServiceSlug; entityType: 'doanh-nghiep'|'ho-kinh-doanh'|'ca-nhan';
  preferredChannel: 'zalo'|'phone'|'email'; callbackWindow: 'sang'|'chieu'|'ngoai-gio';
  companySize?: string; note?: string; consent: true;
  source: { page: string; estimator?: { sector: string; invoices: number; fee: number } ; utm?: Record<string,string> };
};
```
Giữ nguyên các `fieldErrors` tiếng Việt thân thiện (không hiển thị chuỗi zod tiếng Anh "Invalid input: expected string…" như hiện nay — **map lại message tiếng Việt**: "Vui lòng nhập họ tên", "Số điện thoại không hợp lệ (VD: 0901234567)", …; validate SĐT VN `^(0|\+84)\d{9}$` sau khi bỏ khoảng trắng/dấu chấm).

## M-02 · CTA nổi (floating) + thanh CTA mobile
**Story:** Là khách trên điện thoại, tôi luôn thấy nút Gọi / Zalo / Báo giá.

**AC**
1. Component `components/floating-cta.tsx` gắn trong `app/layout.tsx` (mọi trang, trừ `/cam-on`).
2. Mobile (<768px): thanh cố định đáy 3 nút: `Gọi ngay` (`tel:`), `Zalo` (link từ `site.zalo.url`), `Nhận báo giá` (scroll `#bao-gia` hoặc `/lien-he#bao-gia` nếu trang không có form). Có `padding-bottom` cho `body` để không che footer; safe-area iOS (`env(safe-area-inset-bottom)`).
3. Desktop (≥768px): cụm nút tròn góc phải dưới: Zalo + Gọi (tooltip hiện số). Ẩn khi form báo giá đang trong viewport (IntersectionObserver) để không che.
4. Gửi `trackEvent('cta_click', {type:'call'|'zalo'|'quote', page})`.
5. Nếu `site.zalo.verified === false`, vẫn render nhưng log cảnh báo dev.

## M-03 · Cấu hình site một nguồn (`content/site.ts`) + dọn placeholder
**Story:** Là chủ site, tôi sửa hotline/MST/địa chỉ ở **một file** và toàn site cập nhật.

**AC**
1. Tạo `content/site.ts`:
```ts
export const site = {
  brand: 'An Tín Tax', tagline: 'Kế toán thuế trọn gói cho doanh nghiệp',
  legalName: { value: 'Công ty TNHH Tư vấn Thuế & Kế toán An Tín', verified: false },
  taxCode:   { value: '0318456789', verified: false },          // TODO(Nhat)
  license:   { value: 'GCN ĐLT số 1245/GP-ĐLT', verified: false, show: true }, // TODO(Nhat): xác nhận hoặc đặt show:false
  address:   { value: 'Tầng 5, 128 Nguyễn Thị Minh Khai, Quận 3, TP. Hồ Chí Minh', verified: false, mapUrl: '...' },
  hotline:   { display: '1900 633 668', tel: '1900633668', verified: false },
  zalo:      { url: 'https://zalo.me/1900633668', verified: false }, // TODO(Nhat): Zalo OA / số cá nhân thật
  email:     { value: 'hello@antin.tax', verified: false },
  workingHours: { label: 'Thứ 2–Thứ 6 · 08:00–17:30', schema: 'Mo-Fr 08:00-17:30' },
  social: { facebook: '', zalo: '', youtube: '' },   // rỗng => không render
} as const;
```
2. Thay toàn bộ chuỗi hard-code (header, footer, JSON-LD, chính sách, form, trang dịch vụ, CTA) bằng `site.*`. Chạy `rg "1900|0318456789|antin.tax|1245/GP"` phải chỉ còn xuất hiện trong `content/site.ts`.
3. Nếu `license.show=false` thì ẩn hoàn toàn chip "GCN ĐLT…" ở header/footer/năng lực.
4. Script `scripts/check-placeholders.ts` (chạy trong `pnpm prebuild`, chỉ cảnh báo) in danh sách các field `verified:false`.
5. Trong trang dev (`NODE_ENV!=='production'`) hiển thị badge nhỏ "Placeholder" cạnh thông tin chưa xác nhận (tuỳ chọn).

## M-04 · Trang Liên hệ `/lien-he`
**Story:** Là khách, tôi muốn thấy đầy đủ cách liên hệ + bản đồ + form.

**AC**
1. Route `/lien-he`: H1 "Liên hệ An Tín Tax"; 3 thẻ (Hotline, Zalo, Email) + địa chỉ + giờ làm việc + nút "Chỉ đường" (Google Maps) + nhúng bản đồ (`<iframe loading="lazy" title="Bản đồ văn phòng">` từ `site.address.mapEmbedUrl`; nếu rỗng chỉ hiện link).
2. Chứa form báo giá (cùng component `LeadForm`, `id="bao-gia"`), `source.page="/lien-he"`.
3. Thêm "Liên hệ" vào nav chính + footer; thêm vào sitemap.
4. Metadata riêng; JSON-LD `ContactPage` + `AccountingService` (telephone, email, address, openingHours).

## M-05 · Trang Giới thiệu & Đội ngũ `/ve-chung-toi`
**Story:** Là khách, tôi cần biết công ty là ai, ai làm, có chứng chỉ gì trước khi giao sổ sách.

**AC**
1. Route `/ve-chung-toi`; dữ liệu trong `content/about.ts`:
```ts
export const about = {
  story: string[],                     // 2–3 đoạn
  stats: { label: string; value: string; verified: boolean }[],   // vd "Năm kinh nghiệm", "Doanh nghiệp đồng hành"
  values: { title: string; text: string }[],                      // 3–4 giá trị
  team: { name: string; role: string; credentials: string[]; photo?: string; bio?: string; verified: boolean }[],
  certifications: { title: string; issuer?: string; image?: string; verified: boolean }[],
}
```
2. Render: hero ngắn, câu chuyện, thống kê (chỉ hiện stat `verified:true`), lưới đội ngũ (ảnh `next/image`, fallback avatar chữ cái đầu), chứng chỉ/giấy phép, CTA báo giá.
3. Nội dung mặc định phải là **placeholder trung tính** (vd tên "Chuyên viên phụ trách (cập nhật)", `verified:false`) — KHÔNG tạo tên người/chứng chỉ giả; nhóm `verified:false` hiển thị ở dev với nhãn, và ở production **ẩn** (chỉ hiện phần story + values + CTA nếu team/certs trống).
4. Metadata + sitemap + link ở nav (mục "Giới thiệu") và footer.

## M-06 · Trang Bảng giá `/bang-gia` (theo số chứng từ / ngành / nhân sự)
**Story:** Là khách, tôi muốn tự xem mức phí theo quy mô trước khi gọi.

**AC**
1. Tạo `content/pricing.ts` — **tái sử dụng/đồng bộ** với logic estimator đang có trong `components/tools/calculators.tsx` (đọc code, tách hằng số giá ra `content/pricing.ts`, estimator import lại để số liệu trên toàn site luôn khớp). Không đổi con số hiện có; bổ sung bảng mới dưới dạng placeholder `verified:false`.
```ts
export const bookkeepingTiers = [   // đ/tháng, chưa VAT
  { id:'none',   label:'Chưa phát sinh',  invoicesMin:0,  invoicesMax:0,   price: { dichvu_thuongmai: 0, xaydung_sanxuat: 0 } },
  { id:'1-10',   label:'1–10 chứng từ',   invoicesMin:1,  invoicesMax:10,  price: {...} },
  // 11–30, 31–50, 51–100, >100 (price: null => "Báo giá riêng")
] as const;
export const surcharges = { employees: [{from:5,to:15,add:0},...], revenueOver30bn: 0, fdi: null };
export const addOns = [ { slug:'hoa-don-dien-tu', title, fromPrice, unit:'/tháng' }, { slug:'bhxh-bang-luong', ... }, { slug:'thanh-lap-chuyen-doi', ... }, { slug:'quyet-toan-hoan-thue', ... }, { slug:'giai-the-tam-ngung', ... } ];
export const inclusions: string[]; export const exclusions: string[];   // "Bao gồm" / "Không bao gồm (báo giá riêng)"
export const paymentTerms: string[]; export const priceNote = 'Giá tham khảo, chưa gồm VAT; báo giá chính thức theo hợp đồng.';
export const planPeriodDiscount = { yearly: 0.15 }; // giữ toggle Theo quý/Theo năm hiện có
```
2. Route `/bang-gia`: (a) 3 gói hiện có (component sẵn có), (b) bảng giá kế toán theo chứng từ × ngành (tabs "Dịch vụ & Thương mại" / "Xây dựng & Sản xuất"), (c) phụ phí nhân sự, (d) bảng dịch vụ lẻ (HĐĐT, BHXH & bảng lương, thành lập, quyết toán, giải thể/tạm ngừng) mỗi dòng "Từ …đ" + nút "Nhận báo giá" prefill `service`, (e) khối "Đã bao gồm / Không bao gồm", (f) FAQ về phí (lấy từ `content/faq.ts`), (g) CTA.
3. Nút "Nhận báo giá" trong từng dòng → scroll/điều hướng form với `service` & `companySize` đã chọn (query `?service=...&size=...` hoặc custom event như estimator hiện dùng).
4. Disclaimer rõ ràng, nhãn "Cập nhật: {date}" lấy từ `content/pricing.ts#updatedAt`.
5. JSON-LD `OfferCatalog`/`Offer` (priceCurrency VND). Metadata + sitemap + nav "Bảng giá" trỏ `/bang-gia` (anchor `/#pricing` trên home vẫn giữ).
6. Trang dịch vụ `bhxh-bang-luong`: thay "Theo quy mô nhân sự" bằng "Từ …đ/tháng" lấy từ pricing (hoặc "Liên hệ báo giá" nếu null).

## M-07 · Trang Cam kết & bảo mật dữ liệu `/cam-ket`
**Story:** Là khách, tôi muốn biết công ty chịu trách nhiệm gì nếu sai sót và bảo mật chứng từ thế nào.

**AC**
1. Route `/cam-ket` với dữ liệu `content/commitments.ts`: (1) Phạm vi & trách nhiệm trong hợp đồng, (2) Xử lý sai sót / bồi thường (nội dung do chủ site cung cấp — placeholder `verified:false`, hiển thị dạng "Điều khoản cụ thể ghi trong hợp đồng dịch vụ" nếu chưa có), (3) Bảo mật hồ sơ (quyền truy cập, kênh trao đổi chứng từ, thời hạn lưu), (4) Cam kết đúng hạn & lịch nhắc, (5) Hỗ trợ giải trình theo ủy quyền, (6) Quy trình làm việc 4 bước (dùng lại dữ liệu bước ở home).
2. Nút "Tìm hiểu cam kết" ở home trỏ `/cam-ket` (hiện đang trỏ về form). Thêm vào footer.
3. Metadata + sitemap.

## M-08 · Nội dung uy tín trung thực (testimonial / case study)
**AC**
1. Chuyển testimonial, case study, "khách hàng đồng hành" ra `content/proof.ts`, mỗi mục có `verified: boolean` và `isIllustrative?: boolean`.
2. Production: chỉ render mục `verified:true`. Nếu không còn mục nào → **ẩn nguyên section** (không để khung trống). Mục `isIllustrative:true` (chủ site muốn giữ làm demo) hiển thị nhãn bắt buộc "Ví dụ minh họa".
3. Xoá câu khẳng định không kiểm chứng được nếu `verified:false` (vd số liệu "120 hóa đơn/tháng", tên công ty khách).
4. Thêm hạng mục "logo khách hàng" (tuỳ chọn, data-driven, ẩn khi trống).

## M-09 · SEO & deploy sửa lỗi
**AC**
1. `app/layout.tsx`: đặt `metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000')`; bỏ mọi domain hard-code (`thue-hub.vercel.app`) trong canonical, OG, sitemap, robots, JSON-LD → dùng helper `absoluteUrl(path)`. **Sau fix: `og:image` trang chủ phải là URL tuyệt đối của domain production, không phải `localhost:3000`.**
2. `app/sitemap.ts`: thêm route mới (`/lien-he`, `/ve-chung-toi`, `/bang-gia`, `/cam-ket`, `/hoi-dap` nếu làm), thêm `lastModified` (ngày build hoặc ngày bài viết).
3. Production **không** được trả `x-robots-tag: noindex`; chỉ preview/dev (`VERCEL_ENV !== 'production'`) mới noindex. Kiểm tra `/cam-on` và `/cong-khach-hang` (demo) → `robots: {index:false}`.
4. JSON-LD bổ sung: `AccountingService` thêm `logo`, `image`, `priceRange`, `sameAs` (từ `site.social`, bỏ nếu rỗng), `geo` (nếu có); `FAQPage` cho khối FAQ; `BreadcrumbList` cho trang con; `BlogPosting` cho bài tin (headline, datePublished, dateModified, author, publisher); `Service` cho trang dịch vụ.
5. Tối ưu ảnh: chuyển `/images/accounting-desk.png` (1,5 MB) sang WebP/AVIF qua `next/image` (width hợp lý, `sizes`, `priority` chỉ cho hero); `opengraph-image` ≤ 300 KB.
6. Ghi vào README: Vercel prod hiện (`thue-hub.vercel.app`) trả "404" ở `/`, `/robots.txt`, `/lich-thue` → sau khi merge phải **redeploy production** và chạy checklist smoke (mục 5 cuối spec).

## M-10 · Dọn copy & điều hướng
**AC**
1. `/ho-kinh-doanh`: xoá chuỗi "`FEATURE_HKD_ESTIMATE=false`" và câu "Chức năng tính chi tiết đang tạm ẩn theo cấu hình an toàn pháp lý" khỏi UI. Khi `FEATURE_HKD_ESTIMATE` tắt: hiện thẻ thân thiện "Công cụ ước tính thuế hộ kinh doanh sắp ra mắt — để được tính chính xác theo ngành nghề, vui lòng **Nhận tư vấn**" + nút form. (Công cụ thật = S-02.)
2. Khối TNCN: viết lại câu "ngưỡng chi tiết chờ đối chiếu văn bản hướng dẫn" thành disclaimer thông thường ("Kết quả mang tính tham khảo theo quy định hiện hành tại ngày {TAX_RULES_UPDATED_AT}") **sau khi** `PIT_RULES_2026.brackets5.verified` được chủ site xác nhận; hiện tại giữ cờ `verified:false` + hiện nhãn "Tham khảo" nhưng bỏ ngôn ngữ kỹ thuật.
3. Nav chính: `Dịch vụ | Bảng giá | Công cụ | Hộ kinh doanh | Lịch thuế | Tin tức | Giới thiệu | Liên hệ` + nút `Nhận báo giá`. Mục **"Cổng khách hàng" (demo) bỏ khỏi nav chính**; giữ route `/cong-khach-hang` nhưng thêm banner "Bản minh họa — dữ liệu mẫu", `noindex`, và link ở footer "Cổng khách hàng (sắp ra mắt)". Thêm banner demo cả ở khối preview trên home.
4. Footer: liệt kê đủ **6 dịch vụ** (thêm Hóa đơn điện tử, BHXH & bảng lương) + cột "Công cụ" (Ước tính phí, Thuế TNCN, TNDN/GTGT, Lịch thuế) + "Công ty" (Giới thiệu, Cam kết, Liên hệ, Tin tức, Chính sách, Điều khoản).
5. Sửa nhãn bước quy trình ở trang dịch vụ (hiện hiển thị "BƯỚC 0 / 1" tách rời) thành "BƯỚC 1", "BƯỚC 2"…
6. Tab dịch vụ trên home: mỗi thẻ có link "Chi tiết" tới đúng slug (6 dịch vụ đều truy cập được bằng click, không cần gõ URL).

## M-11 · Pháp lý: Chính sách bảo mật (NĐ 13/2023), Điều khoản, Cookie
**AC**
1. Viết lại `/chinh-sach-bao-mat` (nội dung ở `content/legal/privacy.ts`) gồm tối thiểu: đơn vị kiểm soát/xử lý dữ liệu (lấy từ `site`), loại dữ liệu thu thập (họ tên, SĐT/Zalo, email, MST, ghi chú, dữ liệu kỹ thuật/cookie, dữ liệu từ công cụ tính), mục đích, **cơ sở xử lý = sự đồng ý** (checkbox), thời hạn lưu trữ (placeholder, vd 24 tháng — `verified:false`), bên nhận/chia sẻ (nhà cung cấp email/analytics/hosting), chuyển dữ liệu ra nước ngoài (nếu dùng Vercel/Resend… ghi rõ), quyền của chủ thể dữ liệu (truy cập, chỉnh sửa, xóa, rút lại đồng ý, khiếu nại) và cách thực hiện (email + hotline), biện pháp bảo mật, cập nhật chính sách + ngày hiệu lực. Câu cũ "Hệ thống không ghi nhận đầy đủ SĐT… trong nhật ký production" giữ lại (đúng với M-01).
2. Bổ sung `/dieu-khoan-su-dung`: phạm vi sử dụng, **công cụ chỉ tham khảo**, không thay thế tư vấn, giới hạn trách nhiệm, sở hữu trí tuệ nội dung, liên kết ngoài, thay đổi điều khoản, luật áp dụng (VN). Giữ mục "Cổng khách hàng (Demo)".
3. Cookie: component `CookieNotice` (banner nhỏ dưới, lưu lựa chọn trong `localStorage`; chỉ nạp GA4 khi đồng ý nếu `NEXT_PUBLIC_GA_ID` có). Trang `/chinh-sach-cookie` ngắn (hoặc mục trong chính sách bảo mật) liệt kê cookie/analytics.
4. Checkbox consent ở form link tới chính sách; thêm ngày hiệu lực & "Cập nhật lần cuối" ở đầu mỗi trang pháp lý (từ data).
5. Ghi chú trong PR: nội dung pháp lý cần luật sư/chủ site rà soát trước khi go-live.

---

# PHẦN B — SHOULD (sau khi MUST xong, theo thứ tự)

## S-01 · Công cụ "Lương Gross ↔ Net & bảo hiểm" (`/cong-cu/luong-gross-net`)
**Story:** Người lao động/kế toán nhập lương gross → thấy BHXH, thuế TNCN, net (và ngược lại); chủ DN thấy tổng chi phí lao động.
**AC**
1. Route `/cong-cu/luong-gross-net` + thêm vào tab Công cụ ở home. Input: lương (VNĐ), kiểu nhập `gross|net`, mức lương đóng bảo hiểm (mặc định = lương; tùy chọn nhập khác), số người phụ thuộc, vùng (I–IV).
2. Hệ số trong `lib/tax/insurance-rules.ts` (đều có `verified:false` + nguồn + `updatedAt`, **cần chủ site/kế toán xác nhận**):
```ts
export const INSURANCE_2026 = {
  employee: { bhxh: 0.08, bhyt: 0.015, bhtn: 0.01 },
  employer: { bhxh: 0.175, bhyt: 0.03, bhtn: 0.01 },   // tổng ~21.5% (xác minh gồm TNLĐ-BNN 0.5% hay không)
  baseSalary: 2_340_000,                               // mức lương cơ sở -> trần BHXH/BHYT = 20 x
  capSocialHealth: 20,                                 // x lương cơ sở
  regionMinWage: { I: 5_310_000, II: 4_730_000, III: 4_140_000, IV: 3_700_000 }, // trần BHTN = 20 x (lương tối thiểu vùng)
  capUnemployment: 20,
} as const;
```
3. Thuế TNCN dùng lại `PIT_RULES_2026` (giảm trừ 15,5tr/6,2tr, biểu 5 bậc) — **không nhân đôi hằng số**.
4. Gross→Net: `net = gross − BH_nv − TNCN`. Net→Gross: giải bằng bisection (sai số < 1đ), có unit test các ca: 10tr/20tr/50tr/100tr gross, 0–3 người phụ thuộc, lương vượt trần.
5. Hiển thị bảng chi tiết từng khoản (BHXH, BHYT, BHTN, thu nhập tính thuế, thuế từng bậc, net) + chi phí DN trả (gross + BH_dn). Nút "Gửi kết quả cho chuyên viên" (prefill lead, `service: bhxh-bang-luong`).
6. Disclaimer + "Căn cứ" + ngày cập nhật.

## S-02 · Công cụ thuế hộ kinh doanh (kích hoạt `FEATURE_HKD_ESTIMATE`) — **chỉ làm khi chủ site xác nhận bảng tỷ lệ**
**AC**
1. `lib/tax/hkd-rules.ts`: ngưỡng miễn thuế 500tr/năm (đã có), tỷ lệ GTGT/TNCN theo ngành (placeholder `verified:false`), ngưỡng 3 tỷ (đổi phương pháp), mốc HĐĐT 1 tỷ.
2. UI: nhập doanh thu năm + ngành → hiện nhóm áp dụng, thuế GTGT/TNCN ước tính, nghĩa vụ (kê khai, HĐĐT, sổ sách). Chỉ bật khi tất cả hệ số `verified:true`; nếu chưa → giữ thẻ "sắp ra mắt" (M-10).
3. Mở rộng `/ho-kinh-doanh`: checklist chuyển đổi (đăng ký HĐĐT từ máy tính tiền, sổ doanh thu, kê khai định kỳ, khi nào nên lên DN) từ `content/hkd.ts`.

## S-03 · Lịch thuế nâng cấp
**AC** (1) Cột Trạng thái tính động theo `Asia/Ho_Chi_Minh`: `Đã qua` (xám) / `Sắp đến hạn ≤7 ngày` (cam) / `Còn N ngày`; (2) thêm mốc: kê khai tháng ngày 20, lệ phí môn bài 30/01, quyết toán TNCN cá nhân tự quyết toán 30/04, HĐĐT/BCTC theo luật (mốc do chủ site xác nhận, đặt trong `content/tax-calendar.ts` có `legalBasis` + `verified`); (3) nút "Thêm vào lịch" từng dòng + .ics có `VALARM` nhắc trước 3 ngày; (4) filter hiển thị "Chỉ sắp tới"; (5) khối đăng ký nhận nhắc hạn thuế qua email/Zalo → tạo lead `service=khac, note="Đăng ký nhắc lịch thuế"` (chỉ khi M-01 xong; không gửi email tự động trong v0.1); (6) JSON-LD `Event` không bắt buộc.

## S-04 · Trang Hỏi đáp `/hoi-dap`
`content/faq.ts` (≥12 câu, nhóm: Phí & hợp đồng, Chứng từ & hóa đơn, Thuế HKD, Thành lập DN, Bảo mật, Quy trình), accordion, tìm kiếm client-side, JSON-LD `FAQPage`, home & trang dịch vụ dùng chung dữ liệu (`relatedFaq` đã có slug). Thêm vào nav/footer/sitemap.

## S-05 · Tin tức & văn bản pháp luật
1. `content/posts/*.mdx` hoặc `content/posts.ts` (không CMS). Mở rộng ≥10 bài: giảm trừ gia cảnh, HKD sau bỏ thuế khoán, HĐĐT máy tính tiền, quyết toán TNCN, thành lập DN, TT 99/2025 chế độ kế toán, rủi ro hóa đơn đầu vào, bảo hiểm xã hội…
2. `/tin-tuc`: lọc theo chuyên mục (chip), phân trang 9 bài/trang, bài nổi bật; trang bài: mục lục, thời gian đọc, bài liên quan, nút chia sẻ (copy link/Zalo/Facebook), CTA cuối bài, `BlogPosting` JSON-LD, ngày cập nhật. RSS `/feed.xml`.
3. Trang `/van-ban-phap-luat`: danh sách văn bản (số hiệu, tên, ngày hiệu lực, cơ quan ban hành, link nguồn chính thống, tóm tắt 2 dòng) từ `content/legal-docs.ts`; mỗi dòng gắn `verified`.
4. Mỗi bài/văn bản ghi rõ ngày cập nhật + "Nội dung mang tính tham khảo".

## S-06 · Hướng dẫn gửi chứng từ `/gui-chung-tu` (thay thế tạm cho cổng khách hàng)
Nội dung data-driven: các kênh gửi chứng từ (Zalo nhóm, email, link thư mục chia sẻ), cách chụp/scan, đặt tên file, lịch gửi hàng tháng (trước ngày X), checklist chứng từ theo loại hình (DN thương mại/dịch vụ/xây dựng/HKD) có nút tải `.txt` (dùng lại generator checklist hiện có). Không upload file lên server ở v0.1.

## S-07 · Đặt lịch hẹn tư vấn
Chọn 1 trong 2 (hỏi chủ site): (a) nhúng Cal.com/Calendly qua `site.booking.url` (iframe/popup, ẩn nếu rỗng); (b) slot picker nội bộ: chọn ngày (T2–T6, 14 ngày tới) + khung giờ (08:00–11:30, 13:30–17:00, bước 30 phút) → gửi qua `/api/leads` với `appointment: {date, time}` (không kiểm tra trùng lịch; ghi "chờ xác nhận"). Nút "Đặt lịch tư vấn" ở header trang `/lien-he` và bảng giá. Success dùng lại `/cam-on`.

## S-08 · Analytics & đo lường
GA4 qua `next/script` chỉ khi `NEXT_PUBLIC_GA_ID` + đã đồng ý cookie; sự kiện: `lead_submit`, `cta_click`, `calculator_used{tool}`, `calendar_export`, `pricing_view`; UTM → lưu vào `source.utm` của lead (đọc từ query, lưu sessionStorage); thêm hướng dẫn kiểm tra Search Console/sitemap vào README.

## S-09 · Lead magnet
Trang/khối "Tải checklist hồ sơ kế toán" (PDF tĩnh `public/downloads/*.pdf` do chủ site cung cấp hoặc `.txt` tạo sẵn) — tải sau khi điền họ tên + SĐT/email (tạo lead `service=khac, note="Tải checklist"`); chỉ hiện khi file tồn tại.

## S-10 · Landing SEO local
Route `/ke-toan-tphcm` và `/thanh-lap-cong-ty-tphcm` (nội dung riêng ≥600 từ, FAQ, bảng giá tóm tắt, bản đồ, CTA, schema `LocalBusiness`/`Service` + `areaServed: Ho Chi Minh City`), chống nội dung trùng với trang dịch vụ (canonical đúng).

## S-11 · Chat nhanh
Nút Zalo OA widget (script chính thức của Zalo, tải lazy sau tương tác, ẩn nếu `site.zalo.oaId` rỗng) hoặc Messenger — chỉ thêm khi chủ site cung cấp OA/Page ID.

---

# PHẦN C — COULD
- C-01 So sánh gói (bảng chéo, "gói phù hợp với bạn?" quiz 4 câu → gợi ý gói + prefill lead).
- C-02 Chatbot FAQ (rule-based trên `content/faq.ts`; không LLM ở v0.1).
- C-03 Video giới thiệu / video hướng dẫn nhúng lazy.
- C-04 Tính phí thành lập DN (lệ phí nhà nước + dịch vụ) và so sánh loại hình HKD/TNHH.
- C-05 Trang tuyển dụng `/tuyen-dung` + form ứng tuyển (tách `type=job`).
- C-06 Bản tiếng Anh cho khách nước ngoài/FDI (`/en`).
- C-07 Dark mode; in-page print stylesheet cho bảng giá và lịch thuế.
- C-08 Công cụ: lệ phí môn bài, thuế nhà thầu, tiền chậm nộp (0,03%/ngày — cần xác minh).

---

# PHẦN D — LATER (KHÔNG làm trong v0.1)
| ID | Hạng mục | Lý do hoãn |
|---|---|---|
| L-01 | Đăng nhập khách hàng (auth), phân quyền DN | Cần DB + bảo mật + quy trình vận hành |
| L-02 | Cổng khách hàng thật: upload chứng từ, trạng thái hồ sơ, xem báo cáo/biên nhận, nhắn tin với chuyên viên | Phụ thuộc L-01, lưu trữ file, ký hợp đồng bảo mật |
| L-03 | Thanh toán online (VNPay/MoMo/chuyển khoản đối soát), xuất hóa đơn tự động | Phụ thuộc pháp nhân/ngân hàng |
| L-04 | Hợp đồng điện tử / ký số | Pháp lý + tích hợp bên thứ ba |
| L-05 | CRM + DB lưu lead + dashboard quản trị lead | Chủ site đã chưa có nơi lưu DB; v0.1 dùng email/Sheet/Telegram |
| L-06 | Nhắc lịch tự động (Zalo ZNS/email marketing) | Cần OA, mẫu tin duyệt |
| L-07 | Tích hợp dữ liệu cơ quan thuế/HĐĐT (tra cứu MST, trạng thái hóa đơn) | API bên thứ ba, rủi ro pháp lý |
| L-08 | CMS soạn bài (Sanity/Notion/…) | Khi nội dung > ~30 bài |

---

# PHẦN E — Kiểm thử & Definition of Done

**Smoke route (phải 200):** `/`, `/bang-gia`, `/lien-he`, `/ve-chung-toi`, `/cam-ket`, `/cam-on` (noindex), 6 trang `/dich-vu/*`, `/ho-kinh-doanh`, `/lich-thue`, `/tin-tuc` + bài, `/chinh-sach-bao-mat`, `/dieu-khoan-su-dung`, `/cong-khach-hang` (banner demo, noindex), `/robots.txt`, `/sitemap.xml`; `/khong-co` → 404.

**DoD Must:**
- [ ] `pnpm lint`, `pnpm tsc --noEmit`, `pnpm build` xanh.
- [ ] `rg "FEATURE_"` không còn xuất hiện trong text UI.
- [ ] `rg "localhost:3000"` không có trong HTML production; `og:image` tuyệt đối đúng domain.
- [ ] Form: payload rỗng → lỗi tiếng Việt; payload hợp lệ + sink mock → chuyển `/cam-on`; không có sink ở production → thông báo lỗi (không success).
- [ ] Mobile 390px: thanh CTA đáy hoạt động, không che nội dung/footer, form dùng được.
- [ ] Mọi thông tin liên hệ lấy từ `content/site.ts`; script placeholder in danh sách `verified:false`.
- [ ] Không có link chết nội bộ (crawl script `scripts/check-links.ts` hoặc `curl` các href).
- [ ] Sitemap đủ trang mới; robots không chặn trang public.
- [ ] README có: biến môi trường, cách sửa nội dung, cách redeploy, danh sách placeholder chờ chủ site.

**Placeholder cần chủ site cung cấp (Nhat):** hotline thật · Zalo OA/số Zalo · email domain · MST + tên pháp nhân + giấy phép/GCN (hoặc xác nhận bỏ) · địa chỉ · bảng giá chính thức (theo chứng từ/ngành/nhân sự; HĐĐT, BHXH, thành lập, quyết toán) · đội ngũ + ảnh + chứng chỉ · testimonial/khách hàng thật · kênh nhận lead (email/Telegram/Sheet) · domain production · xác nhận hệ số TNCN/BHXH/HKD (`verified:true`) · nội dung điều khoản bồi thường/thời hạn lưu dữ liệu · rà soát pháp lý của chính sách bảo mật.
