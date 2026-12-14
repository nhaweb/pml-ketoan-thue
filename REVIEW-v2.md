# Review UI/UX v2 — An Tín Tax

- **URL lần này:** https://mulch-molecular-pulp.ngrok-free.dev/ (Next.js dev qua ngrok; header `ngrok-skip-browser-warning: 1`)
- **So với:** bản v1 trên https://thue-hub.vercel.app/ — `/workspace/review-antintax/REVIEW.md` (01/12/2026)
- **Thời điểm kiểm tra:** 21:48–21:55, 02/12/2026 (giờ Việt Nam, UTC+7)
- **HTTP:** 200, tải ~4,85s (môi trường dev); LCP `h1` 1496ms ở 1440×900, 1372ms ở 390×844
- **Viewport:** 390×844, 768×1024, 1024×768, 1440×900 (context mới mỗi lần)
- **Mạng:** không có 4xx/5xx cho tài nguyên trang (304 là cache). Console lặp lại `WebSocket HMR ... 503` (lỗi tunnel/dev, không phải 404 ảnh). Response header ngrok: `x-robots-tag: noindex, nofollow`
- **Skill:** đã chạy `search.py` từ repo [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (`src/ui-ux-pro-max/scripts/search.py`) — kết quả ghi ở cuối phần 3 và trong prompt

---

## Đối chiếu với review v1 (đã sửa / còn lỗi / hồi quy)

| Hạng mục v1 | Kết quả v2 (đo được) |
|---|---|
| Form thiếu `name`/`id`, `method="get"` về `#hero` | **Đã sửa markup:** `#bao-gia`, `method="post"`, field `name`/`id` (`lead-name`, `lead-phone`, `lead-company`, `lead-need`), `noValidate`, link “chính sách bảo mật”. **Chưa xong hành vi:** bấm “Đăng ký tư vấn” khi trống **không hiện** thông báo tiếng Việt, `aria-invalid` vẫn `"false"`, không có trạng thái loading/success/error. Footer ghi rõ *“Biểu mẫu trên bản xem trước không gửi hoặc lưu dữ liệu.”* |
| `pattern` điện thoại lỗi console `/v`; `"123"` vẫn valid; tooltip “Please fill out this field.” | **Đã hết** lỗi console `pattern`. Field **không còn** `pattern`. Validate tùy chỉnh **không chạy** (vì `noValidate` + handler không phản hồi). |
| CTA “Nhận báo giá ngay” → `#contact` (footer); `#hero` bị header che (`scroll-padding` 88px / header 103px) | **Đã sửa:** nút header đổi thành **“Báo giá”** `href="#bao-gia"`. Sau khi bấm: `formTop=122px`, `headerBottom=114px`, form **nhìn hết** (`scroll-padding-top: 112px`, `scroll-margin-top: 12px`). “Khám phá dịch vụ” → `#services`. “Nhận tư vấn” / “Đăng ký tư vấn” / “Tìm hiểu cam kết” → `#bao-gia`. |
| Form mobile bắt đầu ở 795px, không CTA trên 390 | **Đã sửa:** form `#bao-gia` top **603px** trong viewport 844; `h1` kết thúc 276px — form nằm trên fold. Header 390 có nút **“Báo giá”** 44px. |
| Teal `#0D9488` 3,74:1 trên CTA | **Gần xong:** nút “Báo giá” trắng trên `#0F766E` (`rgb(15,118,110)`) = **5,47:1** (đạt AA). Còn 2 điểm fail: nhãn “XEM TRƯỚC CỔNG KHÁCH HÀNG” class `text-[#5EEAD4]` nhưng computed là `#0F766E` trên navy = **2,81:1**; dấu chấm logo `text-[#0D9488]` 18px = **3,74:1**. Chữ “giai đoạn” / “vững tâm” vẫn `#0D9488` (chữ lớn, AA large có thể đạt). |
| Placeholder pháp lý `0123-2024`, hotline/email giả | **Đã gỡ số giả.** Thay bằng TODO: `[Tên pháp nhân] · [Mã số thuế]`, `[Số giấy phép đại lý thuế] · [Địa chỉ văn phòng]`, `[Cập nhật hotline, Zalo và email chính thức]`. **Chưa có** dữ liệu thật, **không còn** `tel:` / `mailto:` / `zalo.me` (v1 từng có `tel:1900633668`). |
| 0 ảnh, chỉ Arial | **Đã sửa:** font **Be Vietnam Pro** (205 phần tử; preload woff2). 1 ảnh `/images/accounting-desk.png` 1264×848, hiển thị 96×76, `alt` đầy đủ, tải 200. Chưa dùng `/_next/image`. |
| Thiếu OG / canonical / JSON-LD | **Có markup** `og:*`, `twitter:card`, `canonical`, JSON-LD `AccountingService`. **Còn sai:** `og:image` = `http://localhost:3000/opengraph-image?...` (localhost không resolve từ máy ngoài); `og:url` + `canonical` vẫn `https://thue-hub.vercel.app`; JSON-LD thiếu `legalName`, `taxID`, `telephone`, `address`, `openingHours`. |
| Touch < 44px (hamburger 40, CTA 36, tab 40…) | **Cải thiện rõ:** hamburger **44×44**, “Báo giá” **44px**, tab/FAQ/toggle giá `min-h-11`. Còn fail: link “chính sách bảo mật” trong form **97,7×13px**; “Điều khoản” / “Chính sách” footer **14px** chiều cao; một số `<label>` 15–16px (không phải nút). |
| Menu mobile mở/đóng được | **Hồi quy trên URL này:** bấm “Mở menu” (`aria-controls="mobile-navigation"`) — `aria-expanded` vẫn `false`, **không có** phần tử `#mobile-navigation` trong DOM, panel không mở. Ở **1024×768** nav desktop bị ẩn (`xl:hidden`, breakpoint 1280) nên chỉ còn logo + “Báo giá” + hamburger — **không vào được** Dịch vụ / Bảng giá / FAQ. |
| Tab dịch vụ, slider, TNCN, toggle năm −15%, FAQ, chat, MST mẫu | Markup tốt hơn (`role="tab"`, `aria-pressed`, `aria-controls` FAQ, nhãn “Ước tính” / “Xem trước cổng”). **Hành vi trên URL này không đổi state khi bấm:** tab vẫn 3 card “Khởi sự”; slider `value` có thể = 120 nhưng UI vẫn “35 hóa đơn / 1.250.000đ”; TNCN `#tax-income=50000000`, 3 phụ thuộc nhưng vẫn 11.450.000đ / 967.500đ; “Theo năm” `aria-pressed` không đổi, giá không giảm 15%; FAQ câu 2–5 không mở; nút chat `aria-expanded=false`, không có `#tax-chat-panel`; “Điền thử MST” không điền, tra cứu trống không báo lỗi tiếng Việt. Đo thêm: các nút **không có** key `__react*` sau khi tải — client JS **chưa hydrate** (trang đang Next.js dev + HMR WebSocket 503). Cần đối chiếu lại bằng `next build && next start`. |
| Header không shadow khi cuộn | **Chưa sửa:** `box-shadow: none` khi `scrollY` lớn; header cao 114px desktop / 69px mobile, sticky vẫn đúng. |
| Copyright 2027 | **Đã sửa** thành © **2026**. “Cẩm nang 2027” đổi thành **“Quy trình & FAQ”** (`#guide`, `#faq`). |

---

## 🌟 Điểm Tốt

1. **V1 đã được tiếp thu khá có hệ thống ở tầng markup và visual.** Form có id/name, CTA chính cuộn đúng tới `#bao-gia` và không bị header che, màu nút `#0F766E` đạt 5,47:1, touch 44px cho CTA/hamburger/tab, font Be Vietnam Pro (đúng gợi ý typography tiếng Việt của ui-ux-pro-max), có ảnh bàn làm việc kèm alt, chính sách/điều khoản có mục riêng, gói giá và công cụ được chú thích “ước tính / xem trước” thay vì số giả. Trên mobile 390, form đã lên trên fold và header có nút “Báo giá”. Sticky header, không overflow ngang ở 4 viewport, `prefers-reduced-motion` không còn animation chạy, dấu tiếng Việt ổn, `lang="vi"`.

2. **Hướng tin cậy trung thực hơn:** đã gỡ mã hành nghề `0123-2024` và chỉ số “1.500+ / 70% / 89%” không nguồn; footer để khung “[cần cập nhật]” thay vì bịa số. Đây là bước đúng — phần còn lại là **làm các control chạy lại** và **điền pháp lý + kênh liên hệ thật**.

---

## ⚠️ Lỗi UX/UI & Điểm Cần Cải Tiến

### High

**H1. Toàn bộ widget tương tác gần như không phản hồi trên URL đang review**
- Bấm tab `role="tab"`, hamburger, “Theo năm -15%”, FAQ câu 2–5, “Mở trợ lý thuế”, submit form, “Tra cứu” MST, “Điền thử MST mẫu”: state không đổi.
- Sau khi tải, `button`/`input` **không có** property `__react*`; không bắt được `pageerror`, nhưng HMR `wss://…/_next/hmr` trả **503**.
- Hệ quả với khách: không lọc dịch vụ, không tính lại phí/thuế, không mở menu (nhất là 1024), không thấy lỗi form, không dùng chat, cổng MST chỉ là tĩnh.
- **Việc cần làm ngay:** xác nhận bằng bản production (`next build && next start` hoặc deploy Vercel). Nếu hydrate thiếu, sửa `'use client'` / bundle; đừng chỉ nhìn HTML SSR.

**H2. Menu + breakpoint `xl` khóa điều hướng ở tablet/laptop 1024**
- Hamburger 44×44, `aria-controls="mobile-navigation"` nhưng **không tồn tại** node `#mobile-navigation` (id/controls lệch).
- Tailwind `xl:hidden` (1280px): tại **1024×768** nav “Dịch vụ, Bảng giá, Công cụ…” không hiện, hamburger không mở (xem `at2-issue.png`). Người dùng chỉ còn “Báo giá”.
- Đổi breakpoint thành `lg:` (1024) hoặc hiện đủ nav từ 1024; panel menu phải có `id="mobile-navigation"`, `aria-expanded`, focus, đóng khi chọn anchor.

**H3. Form chưa thu lead và chưa có feedback**
- `noValidate` + không thấy handler: submit rỗng không `role="alert"`, không loading/success/error (trái guideline ui-ux-pro-max *Submit Feedback*: “Don't: Button click with no response”).
- Chính sách footer: bản xem trước **không gửi dữ liệu**. Chưa có Server Action / API (skill `--stack nextjs` khuyên `action={serverAction}`).
- Vẫn thiếu validate SĐT tiếng Việt và `pattern` an toàn.

**H4. Không gọi được / không nhắn được Zalo — FAB đè form**
- Mọi “Yêu cầu gọi tư vấn”, “Yêu cầu tư vấn qua Zalo” và (nếu có) nút điện thoại đều `#bao-gia`, **0** `tel:` / `mailto:` / `zalo.me`.
- 390×844: nút chat 48×48 tại (322, 776) **chồng lên** ô “Họ và tên” (`top=794–838`, `chatOverName: true`). Ở 1024, FAB đè mép phải nút “Đăng ký tư vấn” (ảnh issue).

**H5. Tín hiệu pháp lý vẫn là placeholder — chưa đủ cho đại lý thuế**
- Footer: `[Tên pháp nhân] · [Mã số thuế]`, `[Số giấy phép đại lý thuế] · [Địa chỉ văn phòng]`, `[Cập nhật hotline, Zalo và email chính thức]`. Không bản đồ, không case study, không logo khách, không chứng chỉ hành nghề. JSON-LD cũng thiếu các field này. Skill *Trust & Authority + Conversion* yêu cầu Proof (certs, logos, case studies) trước khi CTA mạnh.

### Medium

**M1. SEO/OG chưa dùng được khi chia sẻ**
- `og:image` trỏ `http://localhost:3000/opengraph-image?…` (không truy cập từ ngoài). Ảnh OG trên chính ngrok và trên Vercel thì 200.
- `canonical` / `og:url` / JSON-LD `url` = `https://thue-hub.vercel.app` trong khi đang xem bản ngrok/dev. `metadataBase` cần trỏ domain thật; skill nextjs: dùng Metadata API, không hard-code localhost.

**M2. Contrast còn 2 điểm fail AA (chữ thường 4,5:1)**
- “XEM TRƯỚC CỔNG KHÁCH HÀNG”: class `text-[#5EEAD4]` bị ghi đè thành `rgb(15,118,110)` trên `#0B2545` = **2,81:1**.
- Dấu `.` logo `text-[#0D9488]` 18px/800 trên trắng = **3,74:1**.
- Focus input: `box-shadow` teal **opacity ~14%** — skill *Focus Appearance* khuyên outline ≥ 2px, contrast trạng thái ≥ 3:1; đừng dùng vòng mờ.

**M3. Công cụ và giá — UI có, số không đổi + lệch chú thích**
- Ước tính mặc định 35 hóa đơn / Thương mại = 1.250.000đ, đã ghi “không phải giá niêm yết” — tốt. Gói “Doanh nghiệp tiêu chuẩn” vẫn 1.200.000đ (ổn nếu giữ chú thích).
- Thiếu máy tính **TNDN / GTGT**, **lịch nộp tờ khai**, **cẩm nang/checklist tải về**.

**M4. Header khi cuộn không có shadow** (`box-shadow: none`). Ảnh mới chỉ 96×76, chưa có ảnh đội ngũ / văn phòng kích thước hero.

### Low

**L1.** Link chính sách trong form 13px chiều cao; link footer 14px — nên `min-h-11` hoặc padding.
**L2.** Portal H2 xuống dòng “Hồ sơ của bạn, / luôn trong tầm tay.” (cố ý 2 dòng, không phải lỗi dấu).
**L3.** HMR WebSocket 503 trên ngrok — chỉ ảnh hưởng dev; production không nên để `[turbopack] hmr-client` lộ ra.
**L4.** `x-robots-tag: noindex` trên tunnel là hợp lý; nhớ `index, follow` trên domain thật (meta đã có).

---

## 🛠️ Code Sửa Tối Ưu

### 1) Menu thật + hiện nav từ 1024px

```tsx
{/* Đổi xl:hidden → lg:hidden; gắn id cho PANEL, không phải nút */}
<button
  type="button"
  className="grid size-11 place-items-center rounded-xl border border-slate-200 lg:hidden"
  aria-label={open ? "Đóng menu" : "Mở menu"}
  aria-expanded={open}
  aria-controls="mobile-navigation"
  onClick={() => setOpen((v) => !v)}
>
  …
</button>

{open && (
  <nav id="mobile-navigation" className="lg:hidden border-t border-slate-200 bg-white px-5 py-4" role="navigation">
    {[
      ["Dịch vụ", "#services"],
      ["Bảng giá", "#pricing"],
      ["Công cụ tính thuế", "#tools"],
      ["Tra cứu hồ sơ", "#portal"],
      ["Quy trình & FAQ", "#guide"],
      ["Liên hệ", "#contact"],
    ].map(([label, href]) => (
      <a key={href} href={href} className="flex min-h-11 items-center text-sm font-semibold text-slate-800" onClick={() => setOpen(false)}>
        {label}
      </a>
    ))}
    <a href="#bao-gia" className="mt-2 flex min-h-11 items-center justify-center rounded-xl bg-[#0F766E] font-bold text-white" onClick={() => setOpen(false)}>
      Báo giá
    </a>
  </nav>
)}

<nav className="hidden items-center gap-5 lg:flex">{/* cùng 6 link, hiện từ 1024 */}</nav>
```

Toàn bộ tab / slider / FAQ / chat / toggle giá phải nằm trong Client Component (`"use client"`) và kiểm tra lại sau `next build`.

### 2) Form: lỗi tiếng Việt, 4 trạng thái, Server Action (theo skill nextjs)

```tsx
"use client"
// Không form.reset() khi lỗi — guideline "Preserve Input After Failed Submit"

const PHONE_RE = /^[0-9+().\s-]{9,16}$/

async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault()
  // validate gần từng field, role="alert", aria-invalid, aria-describedby
  // setStatus("loading" | "success" | "error")
  // await submitLead(formData)  // server action
}
```

```tsx
// app/actions/leads.ts
"use server"
export async function submitLead(formData: FormData) { /* lưu / email; trả {ok, message} */ }
```

```html
<!-- Liên hệ thật, không trỏ #bao-gia cho kênh gọi -->
<a href="tel:1900633668" className="inline-flex min-h-11 items-center gap-2">1900 633 668</a>
<a href="https://zalo.me/1900633668" className="inline-flex min-h-11 items-center gap-2" target="_blank" rel="noopener noreferrer">Zalo tư vấn</a>
<a href="mailto:hello@antin.tax" className="inline-flex min-h-11 items-center gap-2">hello@antin.tax</a>
```

FAB: `bottom` đủ lớn để không đè `#lead-name` / nút submit (ví dụ `bottom-20` khi form trong viewport), hoặc ẩn khi field đang focus.

### 3) Contrast + metadata (chốt token skill color `#0F766E`)

```css
/* Nhãn trên navy: giữ đúng #5EEAD4, không để utility khác ghi đè */
.eyebrow-on-dark { color: #5EEAD4 !important; } /* hoặc tăng độ ưu tiên */
/* Logo: đổi #0D9488 → #0F766E cho chữ nhỏ */
html { scroll-padding-top: 112px; }
.site-header[data-scrolled="true"] { box-shadow: 0 1px 0 0 rgb(15 23 42 / 0.08), 0 8px 24px -16px rgb(15 23 42 / 0.25); }
:focus-visible { outline: 2px solid #0F766E; outline-offset: 2px; }
```

```ts
// app/layout.tsx — skill: Use metadata API, metadataBase domain thật
export const metadata = {
  metadataBase: new URL("https://thue-hub.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
}
```

---

## Bảng Feature / Function cần bổ sung

Ghi chú trạng thái trên URL ngrok lúc 21:48–21:55, 02/12/2026 (giờ Việt Nam). **P0** làm trước thì trang mới dùng được; **P1** tăng chuyển đổi/tin cậy; **P2** nâng chuyên sâu ngành thuế.

| # | Feature | Trạng thái đo được | Ưu tiên |
|---|---|---|---|
| 1 | Form tư vấn: validate tiếng Việt, loading / success / error, **gửi được** lead (Server Action/API) | **Một phần / gãy:** markup đủ; submit không phản hồi; chưa lưu dữ liệu | **P0** |
| 2 | Sửa hydrate / JS client (menu, tab, FAQ, slider, TNCN, giá năm, chat, MST) | **Gãy** trên URL này (không `__react*`, click không đổi state) | **P0** |
| 3 | Menu mobile/tablet + nav đủ từ 1024px, `id="mobile-navigation"` đúng panel | **Gãy** (hamburger không mở; 1024 mất nav) | **P0** |
| 4 | Hotline `tel:`, Zalo `zalo.me`, `mailto:` — CTA dính, không đè form | **Thiếu / sai:** mọi kênh đang `#bao-gia`; FAB đè `#lead-name` | **P0** |
| 5 | Khối pháp lý thật: tên DN, MST, số giấy phép đại lý thuế, địa chỉ + Maps, giờ làm việc | **Một phần:** chỉ còn placeholder `[…]` | **P0** |
| 6 | OG/canonical/JSON-LD trỏ domain + ảnh thật, đủ `taxID` / `address` / `telephone` | **Một phần:** có thẻ nhưng `og:image` localhost, URL Vercel | **P0** |
| 7 | Ước tính phí kế toán (loại hình, ngành, số hóa đơn) chạy đúng + đồng bộ chú thích giá | **Một phần:** UI + chú thích “ước tính”; số không đổi khi tương tác | **P1** |
| 8 | Máy tính TNCN (đúng biểu lũy tiến — công thức mặc định v1 đã đúng) | **Một phần:** số mặc định đúng, không tính lại khi đổi input | **P1** |
| 9 | Toggle giá theo năm −15% | **Một phần:** UI có, không áp dụng khi bấm | **P1** |
| 10 | Tab so sánh nhóm dịch vụ | **Một phần:** 3 nhóm trong markup, không đổi panel | **P1** |
| 11 | FAQ accordion + `aria-controls` | **Một phần:** 5 câu, chỉ câu 1 mở sẵn, câu khác không bung | **P1** |
| 12 | Cổng MST: empty state tiếng Việt; nếu chưa có API thì giữ “xem trước” + dữ liệu mẫu khi bấm thử | **Một phần:** nhãn trung thực; tra cứu/mẫu không chạy | **P1** |
| 13 | Social proof thật: case study, logo khách, testimonial (tên + vai trò), chứng chỉ — theo pattern Trust & Authority | **Thiếu** (đã gỡ số 1.500+ nhưng chưa thay bằng proof thật) | **P1** |
| 14 | Trang/file **Cẩm nang / checklist** thuế (PDF hoặc trang), lịch **nộp tờ khai tháng/quý** | **Thiếu** (nav đã đổi thành Quy trình & FAQ, chưa có tài liệu tải) | **P1** |
| 15 | Máy tính **TNDN** và **GTGT** (tạm tính, có disclaimer) | **Thiếu** | **P2** |
| 16 | Tra cứu MST / tình trạng DN nối API thật (hoặc deep-link Cổng TTĐT thuế) | **Thiếu** (chưa kết nối, đã ghi chú) | **P2** |
| 17 | Chat “Trợ lý thuế” (role=dialog) hoặc ẩn đến khi có AI; ưu tiên dẫn về form/hotline | **Một phần / gãy:** nút có, panel không mở | **P2** |
| 18 | Ảnh `next/image` kích thước lớn hơn (hero/đội ngũ), Noto Sans fallback, shadow header | **Một phần:** 1 ảnh 96×76, Be Vietnam Pro đã có | **P2** |

---

## Gợi ý đã lấy từ ui-ux-pro-max (`search.py`)

Chạy thật, không phải nhớ máy:

```bash
python3 src/ui-ux-pro-max/scripts/search.py "accounting tax firm professional trust B2B SME Vietnam" --design-system -p "An Tin Tax"
python3 src/ui-ux-pro-max/scripts/search.py "professional vietnamese typography finance" --domain typography
python3 src/ui-ux-pro-max/scripts/search.py "professional finance tax trust teal navy" --domain color
python3 src/ui-ux-pro-max/scripts/search.py "professional financial corporate trust" --domain style
python3 src/ui-ux-pro-max/scripts/search.py "form validation lead capture trust" --domain ux
python3 src/ui-ux-pro-max/scripts/search.py "touch target focus contrast" --domain ux
python3 src/ui-ux-pro-max/scripts/search.py "hero social-proof pricing testimonial calculator" --domain landing
python3 src/ui-ux-pro-max/scripts/search.py "nextjs image font metadata form" --stack nextjs
```

Kết quả dùng cho Antigravity:

- **Design system:** pattern **Trust & Authority + Conversion** — Hero (uy tín) → Proof (logo, chứng chỉ, số liệu) → Solution → CTA “Get Quote”; style **Accessible & Ethical**; contrast 4,5:1; focus rõ; 44px; `prefers-reduced-motion`. Tránh thiết kế vui, ẩn thông tin pháp lý, gradient tím AI.
- **Typography (`--domain typography`, ưu tiên cho tiếng Việt):** **Be Vietnam Pro + Noto Sans** (site đã dùng Be Vietnam Pro — giữ, thêm Noto Sans fallback). *Không* đổi sang EB Garamond/Lato của `--design-system` mặc định vì kém phù hợp dấu Việt.
- **Color:** token **`#0F766E` / trắng** (đúng palette “Trust teal” — site đã áp cho nút, đạt 5,47:1). Accent phụ có thể `#0369A1`. Trên nền navy dùng `#5EEAD4`, không dùng `#0F766E`.
- **UX:** hiện lỗi cạnh field; không `reset()` khi submit lỗi; luôn có loading → success/error; label `htmlFor`; focus 2px + offset 2px.
- **Landing:** social proof (testimonial có ảnh, tên, vai trò) **trước** CTA lặp.
- **Next.js:** Metadata API + `metadataBase`; form dùng **Server Action**.

---

## Prompt cho Antigravity (ui-ux-pro-max)

Dán lần lượt. Skill cài bằng `uipro init --ai antigravity`. Agent phải gọi `search.py` **đường dẫn đầy đủ trong thư mục skill**, query 2–5 từ, một ý. Nếu 0 kết quả: thu hẹp rồi mới fallback và nói rõ.

### Prompt 0 — Chạy skill và chốt token

```
Hãy dùng skill ui-ux-pro-max cho project An Tín Tax (đại lý / dịch vụ kế toán thuế B2B và hộ kinh doanh Việt Nam, Next.js App Router + Tailwind + shadcn, đang dev local / ngrok).

Chạy, đúng đường dẫn đầy đủ:

python3 <skill>/scripts/search.py "accounting tax firm professional trust B2B SME Vietnam" --design-system -p "An Tin Tax"
python3 <skill>/scripts/search.py "professional vietnamese typography finance" --domain typography
python3 <skill>/scripts/search.py "professional finance tax trust teal navy" --domain color
python3 <skill>/scripts/search.py "form validation lead capture trust" --domain ux
python3 <skill>/scripts/search.py "touch target focus contrast" --domain ux
python3 <skill>/scripts/search.py "hero social-proof pricing testimonial calculator" --domain landing
python3 <skill>/scripts/search.py "nextjs image font metadata form" --stack nextjs

Chốt token (nếu search ra khác thì ghi rõ và giải thích, đừng im lặng đổi):
- Pattern: Trust & Authority + Conversion
- Style: Accessible & Ethical (header có thể giữ backdrop-blur nhẹ; đừng biến cả landing thành glassmorphism)
- Font: Be Vietnam Pro + Noto Sans (giữ Be Vietnam Pro hiện có)
- Nút/CTA: #0F766E trên trắng (đã đạt 5.47:1). Trên nền navy #0B2545 dùng chữ #5EEAD4, không dùng #0F766E
- Accent phụ (link/hover phụ): #0369A1 nếu cần
- Focus: outline 2px solid #0F766E; outline-offset 2px
- Touch: min 44px cho nút/link điều hướng
```

### Prompt 1 — P0: hydrate, menu 1024, form, liên hệ, không đè CTA

```
Dùng ui-ux-pro-max (--domain ux: Submit Feedback, Preserve Input After Failed Submit, Form Labels, Touch Target; --stack nextjs: Server Actions). Landing An Tín Tax, Next.js local/ngrok.

Các lỗi đã đo 02/12/2026 trên https://mulch-molecular-pulp.ngrok-free.dev và PHẢI sửa (kiểm tra bằng next build && next start, không chỉ dev HMR):

1) Client JS không hydrate: bấm tab dịch vụ, “Theo năm -15%”, FAQ câu 2–5, slider hóa đơn, input TNCN, hamburger, chat, submit form, “Điền thử MST” đều không đổi UI. Sửa để các Client Component gắn event thật. Không để trang chỉ là HTML tĩnh.

2) Menu: aria-controls="mobile-navigation" đang không trỏ tới panel nào (không có id đó, hoặc id đặt nhầm). Tạo nav#mobile-navigation, aria-expanded, đóng khi chọn link, có CTA “Báo giá”. Đổi xl:hidden thành lg:hidden — tại 1024×768 hiện nay nav desktop bị ẩn và hamburger không mở nên không vào được Dịch vụ/Bảng giá (ảnh issue).

3) Form #bao-gia: noValidate đang nuốt lỗi native, nhưng validate JS không chạy — bấm “Đăng ký tư vấn” khi trống không có role="alert", aria-invalid vẫn false. Thêm lỗi tiếng Việt cạnh field; SĐT từ chối "123"; 4 trạng thái idle/loading/success/error; không reset form khi lỗi; nối Server Action (có thể ghi log/email). Bỏ disclaimer “không gửi dữ liệu” khi đã nối backend.

4) “Yêu cầu gọi tư vấn” / “Zalo” / nút điện thoại nổi phải là tel: và https://zalo.me/… + mailto: — không trỏ #bao-gia. Trên 390, nút chat 48×48 tại y=776 đang đè ô #lead-name (top 794–838). Trên 1024, FAB đè mép phải nút submit. Đẩy FAB hoặc ẩn khi form field trong vùng an toàn.

Giữ: cuộn #bao-gia không bị header che (scroll-padding-top 112px đang đúng), màu nút #0F766E, Be Vietnam Pro, CTA header “Báo giá”.
```

### Prompt 2 — P0/P1: pháp lý, SEO, proof, công cụ chạy đúng

```
Dùng ui-ux-pro-max (--design-system Trust & Authority + Conversion, --domain landing social-proof, --stack nextjs metadata). An Tín Tax, Next.js.

1) Thay toàn bộ placeholder footer:
[Tên pháp nhân], [Mã số thuế], [Số giấy phép đại lý thuế], [Địa chỉ văn phòng], [Cập nhật hotline, Zalo và email chính thức]
bằng thông tin thật (nếu user chưa cung cấp, để TODO một chỗ và không publish). Thêm link Google Maps. Bổ sung JSON-LD AccountingService: legalName, taxID, telephone, email, address, openingHours. metadataBase + og:image trỏ domain thật (hiện og:image = http://localhost:3000/opengraph-image, canonical/og:url đang thue-hub.vercel.app).

2) Khối Proof dưới hero (skill: logos, certs, case studies — không bịa “1.500+” nếu chưa có nguồn): 3–6 testimonial (ảnh, tên, chức danh, loại DN) hoặc logo khách + 1 case study ngắn.

3) Khi JS đã chạy: tab 3 nhóm dịch vụ đổi đúng panel; slider + select ngành cập nhật “Ước tính” và giữ chú thích “không phải giá niêm yết”; TNCN tính lại đúng biểu lũy tiến; “Theo năm -15%” đổi 500.000→425.000, 1.200.000→1.020.000, 3.500.000→2.975.000đ và aria-pressed; FAQ mở từng câu (aria-controls sẵn); cổng MST: để trống thì báo tiếng Việt, nút mẫu 0312345678 hiện dữ liệu minh họa kèm disclaimer.

4) P1 nội dung: thêm trang hoặc PDF “Checklist / Cẩm nang nghĩa vụ thuế” (tải được) và một lịch nộp tờ khai theo tháng/quý (bảng đơn giản, disclaimer). Nav có thể thêm “Cẩm nang” hoặc “Lịch thuế” khi đã có nội dung — đừng đặt tên nếu chưa có trang.
```

### Prompt 3 — P2 polish: TNDN/GTGT, ảnh, contrast, focus, header

```
Dùng ui-ux-pro-max (--domain color typography ux, --stack nextjs). An Tín Tax.

1) Thêm 2 máy tính ước tính có disclaimer: thuế TNDN (doanh thu/chi phí hoặc lãi ước tính) và GTGT (phương pháp khấu trừ vs trực tiếp) — không thay thế tư vấn hồ sơ thật. Bố cục cạnh khối TNCN hiện có.

2) Contrast: buộc “XEM TRƯỚC CỔNG KHÁCH HÀNG” trên nền #0B2545 là #5EEAD4 (hiện class đúng nhưng computed #0F766E, 2.81:1). Đổi dấu chấm logo text-[#0D9488] sang #0F766E. Header khi scrollY>8 có shadow-sm. :focus-visible outline 2px solid #0F766E offset 2px, không box-shadow opacity 14%.

3) Ảnh: dùng next/image cho accounting-desk và thêm 1 ảnh hero/đội ngũ lớn hơn 96×76, alt tiếng Việt. Fallback font Noto Sans cạnh Be Vietnam Pro. Link chính sách trong form và footer min-h-11.

4) Widget chat: chỉ hiện khi đã có nội dung; role="dialog", aria-label, nút đóng; hoặc ẩn nếu chỉ là “AI sắp ra mắt”. Ưu tiên dẫn tới #bao-gia / tel / Zalo.

Không phá cuộn #bao-gia, bảng giá, typography Be Vietnam Pro, màu nút #0F766E. Kiểm tra 390, 768, 1024, 1440: nav dùng được, không overflow ngang, FAB không đè field/submit.
```

---

*Ảnh: `at2-1440-hero.png` (hero desktop đã có form, font, ảnh bàn làm việc), `at2-390-hero.png` (form đã lên fold, FAB đè ô tên), `at2-issue.png` (1024×768: mất nav desktop, hamburger, FAB đè nút “Đăng ký tư vấn”).*
