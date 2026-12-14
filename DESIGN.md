---
name: PML Tax
description: Sổ cái minh bạch — hệ thống thiết kế tin cậy, rõ ràng từng con số cho dịch vụ kế toán thuế doanh nghiệp và hộ kinh doanh Việt Nam.
colors:
  primary-navy: "#0B2545"
  trust-teal: "#0F766E"
  trust-teal-hover: "#115E59"
  mint-on-dark: "#5EEAD4"
  selection-mint: "#CCFBF1"
  og-subtitle: "#D7E4F0"
  paper-white: "#FFFFFF"
  paper-mist: "#F6F9FC"
  ledger-tint: "#F2FAF9"
  slate-border: "#E2E8F0"
  input-border: "#CBD5E1"
  ink-body: "#334155"
  ink-muted: "#475569"
  error-crimson: "#B42318"
  error-surface: "#FEF2F2"
  warning-amber: "#B45309"
typography:
  display:
    fontFamily: "Be Vietnam Pro, Noto Sans, Arial, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.045em"
  display-mobile:
    fontFamily: "Be Vietnam Pro, Noto Sans, Arial, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Be Vietnam Pro, Noto Sans, Arial, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.04em"
  metric:
    fontFamily: "Be Vietnam Pro, Noto Sans, Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  brand:
    fontFamily: "Be Vietnam Pro, Noto Sans, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Be Vietnam Pro, Noto Sans, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 800
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Be Vietnam Pro, Noto Sans, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  input:
    fontFamily: "Be Vietnam Pro, Noto Sans, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  subhead:
    fontFamily: "Be Vietnam Pro, Noto Sans, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "Be Vietnam Pro, Noto Sans, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0em"
  eyebrow:
    fontFamily: "Be Vietnam Pro, Noto Sans, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.12em"
rounded:
  input: "11px"
  button: "12px"
  card: "20px"
  tool: "24px"
  banner: "28px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section-mobile: "48px"
  section-desktop: "80px"
components:
  button-primary:
    backgroundColor: "{colors.trust-teal}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.button}"
    height: "44px"
    padding: "0 16px"
  button-primary-hover:
    backgroundColor: "{colors.trust-teal-hover}"
  button-secondary:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.primary-navy}"
    rounded: "{rounded.button}"
    height: "44px"
    padding: "0 16px"
  input-field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.primary-navy}"
    rounded: "{rounded.input}"
    height: "46px"
    padding: "0 14px"
  service-card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-body}"
    rounded: "{rounded.card}"
    padding: "22px"
  tool-card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-body}"
    rounded: "{rounded.tool}"
    padding: "28px"
---

# Design System: PML Tax

## Overview
**Creative North Star: "The Transparent Ledger"**

PML Tax được thiết kế như một cuốn sổ cái minh bạch: nơi mọi con số thuế, mức phí và cam kết hợp đồng đều hiện lên rõ ràng trên nền sáng thoáng đãng, không giấu sau lớp trang trí rườm rà. Cảm giác tổng thể là sự điềm tĩnh, chuẩn mực và có thẩm quyền của một đơn vị tư vấn tài chính — thuế, nhưng đủ gần gũi để chủ doanh nghiệp SME và hộ kinh doanh dễ dàng tự tính toán và ra quyết định.

Hệ thống kiên định với chế độ sáng (light mode), từ chối hoàn toàn các dải màu gradient AI tím/hồng, hiệu ứng kính mờ toàn trang (glassmorphism), hay việc dùng emoji thay thế cho icon nghiệp vụ. Mỗi thành phần đều ưu tiên khả năng đọc lướt nhanh trên màn hình di động (từ 360px trở lên) và sự chính xác của số liệu.

**Key Characteristics:**
- Bố cục xen kẽ nhịp nhàng giữa nền trắng tinh (`#FFFFFF`) và sương giấy nhạt (`#F6F9FC`).
- Số liệu tiền tệ luôn căn thẳng cột (`tabular-nums`) và đặt trong khung kết quả xanh ngọc nhạt (`#F2FAF9`).
- Tương tác tinh tế, tôn trọng `prefers-reduced-motion` và giữ vùng chạm tối thiểu 44px cho mọi thao tác.

## Colors
Bảng màu tối giản xoay quanh cặp xanh hải quân sâu và xanh ngọc tin cậy trên nền giấy sáng, bảo đảm độ tương phản WCAG 2.2 AA (≥ 4,5:1).

### Primary
- **Ledger Navy** (`#0B2545`): Dùng cho tiêu đề lớn, wordmark `pml.`, nút tab đang chọn, và nền khối banner/footer có độ uy tín cao.
- **Trust Teal** (`#0F766E`): Màu nhấn và hành động chính duy nhất (CTA "Nhận báo giá", nút gửi biểu mẫu, focus ring, số thuế tạm tính); trạng thái hover chuyển sang (`#115E59`).
- **Mint on Dark** (`#5EEAD4`): Màu nhãn eyebrow và điểm nhấn khi đặt trên nền Ledger Navy (`#0B2545`) để giữ độ tương phản rõ ràng.

### Neutral
- **Paper White** (`#FFFFFF`): Nền chính của các thẻ dịch vụ, công cụ tính, bảng giá và biểu mẫu.
- **Paper Mist** (`#F6F9FC`): Nền xen kẽ cho các phân đoạn (Hero, Công cụ, Bảng giá, FAQ) giúp tách nhịp đọc tự nhiên mà không cần đường kẻ nặng.
- **Ledger Tint** (`#F2FAF9`): Nền riêng cho khung hiển thị kết quả tính toán (phí kế toán, thuế TNCN, TNDN, GTGT, HKD).
- **Slate Border / Input Border** (`#E2E8F0` / `#CBD5E1`): Viền mảnh 1px định hình thẻ và ô nhập liệu.
- **Ink Body / Ink Muted** (`#334155` / `#475569`): Chữ nội dung chính và chú thích phụ, tránh dùng xám quá nhạt gây giảm khả năng đọc.
- **Error Crimson / Warning Amber** (`#B42318` / `#B45309`): Dùng kèm icon cảnh báo và nền nhạt (`#FEF2F2`) cho thông báo lỗi hoặc lưu ý tham khảo.

### Named Rules
**The One Teal Action Rule.** Trên mỗi màn hình, chỉ CTA chính ("Nhận báo giá" / "Đăng ký tư vấn") được tô nền đặc Trust Teal; các liên kết phụ và nút thứ cấp giữ nền trắng viền mảnh hoặc Ledger Navy.

## Typography
**Display / Body / Label Fonts:** `Be Vietnam Pro` làm font chính kết hợp fallback `Noto Sans` (nạp qua `next/font/google` với đầy đủ dấu tiếng Việt), mang lại hình khối chữ rõ nét, khoảng mở chữ rộng và hiển thị số tiền sắc sảo.

### Hierarchy
- **Display** (`800`, `clamp(36px, 5vw, 56px)`, line-height `1.12`, tracking `-0.045em`): Chỉ dùng cho tiêu đề Hero (`h1`).
- **Headline** (`800`, `clamp(1.85rem, 3.2vw, 2.5rem)`, line-height `1.15`, tracking `-0.04em`): Tiêu đề các phân đoạn chính trên trang.
- **Title** (`700–800`, `17px–20px`, line-height `1.35`): Tiêu đề thẻ dịch vụ, thẻ công cụ và tiêu đề form.
- **Body** (`400`, `17px`, line-height `1.65`): Văn bản nội dung chính, đảm bảo đọc thoải mái trên cả desktop và mobile.
- **Label** (`700`, `14px`, line-height `1.4`): Nhãn trường nhập liệu và nút điều hướng (`15px` trên thanh nav chính).
- **Eyebrow & Caption** (`600–800`, `13px` tối thiểu): Nhãn phân loại trên tiêu đề (`letter-spacing: 0.12em`) và dòng ghi chú pháp lý; không sử dụng cỡ chữ nhỏ hơn `13px`.

### Named Rules
**The Tabular Ledger Rule.** Mọi giá trị tiền tệ (`VNĐ`), phần trăm thuế suất và bộ đếm ngày đến hạn bắt buộc bật `tabular-nums` để các cột số trong bảng và máy tính luôn thẳng hàng khi thay đổi giá trị.

## Layout
Lưới nội dung tối đa `1240px` căn giữa (`padding-inline: 20px` trên mobile, `24px` trên tablet/desktop), sử dụng nhịp khoảng cách bội số 4pt. Khoảng đệm dọc mỗi phân đoạn là `72px–80px` trên desktop (`4.5rem–5rem`) và thoáng gọn trên mobile. Điểm gãy đáp ứng chính: `640px` (sm), `768px` (md), `1024px` (lg — chuyển bố cục 2 cột Hero/Công cụ), `1280px` (xl — mở toàn bộ thanh điều hướng 8 mục). Tránh tràn ngang toàn trang bằng `overflow-x: clip` và giữ `min-w-0` cho các cột grid.

## Elevation & Depth
**Layered & Crisp:** Hệ thống ưu tiên bề mặt phẳng với viền mảnh `1px` (`#E2E8F0`) và phân tầng bằng nền xen kẽ (`#FFFFFF` trên `#F6F9FC`), chỉ dùng bóng đổ nhẹ có chủ đích để tách lớp tương tác.

- **Lead Form Shadow** (`0 24px 80px -42px rgba(11, 37, 69, 0.28)`): Tạo điểm neo thị giác cho form báo giá ở Hero.
- **Tool Card Shadow** (`0 8px 30px -25px rgba(11, 37, 69, 0.2)`): Nâng nhẹ các khối công cụ tính toán khỏi nền Paper Mist.
- **Scrolled Header Shadow** (`0 1px 0 0 rgb(15 23 42 / 0.08), 0 8px 24px -16px rgb(15 23 42 / 0.25)`): Chỉ xuất hiện khi `scrollY > 8` kèm thu gọn padding header.
- **Card Hover Lift** (`translateY(-3px)` + viền `#99F6E4`): Phản hồi nhẹ nhàng khi di chuột vào thẻ dịch vụ.

## Shapes
Ngôn ngữ bo góc mềm mại nhưng kỷ luật theo cấp bậc kích thước khối:
- **Ô nhập liệu** (`11px` radius): Cao `46px`, chữ `16px` để ngăn trình duyệt iOS tự phóng to khi chạm.
- **Nút bấm & Tab** (`12px` radius): Chiều cao tối thiểu `44px` (`min-h-11`).
- **Thẻ dịch vụ & Biểu mẫu** (`20px` radius): Viền mảnh `1px solid #E2E8F0`.
- **Thẻ công cụ & Khối Portal** (`24px–28px` radius): Tạo khung bao bọc rõ ràng cho vùng nhiều trường nhập và bảng số liệu.
- **Nhãn trạng thái & Nút nổi** (`9999px` pill): Bo tròn hoàn toàn cho badge và cụm nút Zalo/Hotline nổi.

## Components
- **Primary & Secondary Buttons:** Cao tối thiểu `44px`, bo góc `12px`, chữ `14px–15px` đậm (`700`). Nút chính dùng nền Trust Teal (`#0F766E`, hover `#115E59`), chữ trắng; nút phụ dùng nền trắng viền `#E2E8F0`, chữ Ledger Navy (`#0B2545`). Focus hiển thị viền ngoài `2px solid #0F766E` cách `2px`.
- **Form Inputs & Error States:** Nhãn luôn hiển thị phía trên ô nhập (`14px`), ô nhập cao `46px`, chữ `16px`, bo góc `11px`, viền `#CBD5E1`. Khi `aria-invalid="true"`, viền chuyển Error Crimson (`#B42318`) trên nền `#FEF2F2`, kèm thông báo lỗi `13px` gắn icon `AlertCircle` và `role="alert"` ngay bên dưới; các hàng 2 cột luôn căn đỉnh (`align-content: start`) để không bị xô lệch khi có lỗi.
- **Navigation & Mobile CTA Bar:** Thanh điều hướng dính trên cùng thu gọn padding khi cuộn; trên mobile `< 420px` chỉ giữ logo rút gọn và nút menu để tránh tràn ngang, kết hợp thanh CTA cố định đáy màn hình (`Gọi ngay`, `Zalo` nháy nhẹ `.zalo-pulse`, `Nhận báo giá`) tự ẩn khi form `#bao-gia` nằm trong viewport.
- **Service & Pricing Cards:** Bố cục thẻ dọc với ô icon vuông bo góc (`42×42px`, nền `#EFFAF8`, icon `lucide-react` màu `#0F766E`), tiêu đề, mô tả ngắn và chân thẻ chứa mức giá tham khảo cùng liên kết chi tiết.
- **Calculator Panels:** Bố cục 2 cột trên desktop (nhập bên trái, kết quả nền `#F2FAF9` có `aria-live="polite"` bên phải), kèm bảng diễn giải từng bước, căn cứ pháp lý, ngày cập nhật và nút chuyển kết quả sang form báo giá.

## Do's and Don'ts

### Do:
- **Do** giữ nguyên chế độ sáng mặc định (`#FFFFFF` / `#F6F9FC`), wordmark `pml.` và cặp màu `#0B2545` / `#0F766E`.
- **Do** đặt cỡ chữ ô nhập ở mức `16px`, nội dung chính `17px`, nhãn `14px` và mọi chữ phụ từ `13px` trở lên.
- **Do** sử dụng `lucide-react` đồng bộ cho mọi icon và bật `tabular-nums` cho mọi số tiền, phần trăm, đếm ngược.
- **Do** hiển thị căn cứ pháp lý, ngày cập nhật và nhãn tham khảo rõ ràng dưới mỗi công cụ tính toán.
- **Do** vô hiệu hóa mọi hiệu ứng chuyển động khi hệ thống bật `prefers-reduced-motion: reduce`.

### Don't:
- **Don't** dùng cỡ chữ nhỏ hơn `13px` ở bất kỳ nhãn, badge hay ghi chú chân trang nào.
- **Don't** hardcode số liệu thuế, giá gói hoặc thông tin công ty trực tiếp trong JSX; mọi thay đổi phải đi qua `content/*.ts` và `lib/tax/*.ts`.
- **Don't** dùng emoji thay cho icon hay thêm dải màu gradient tím/hồng trang trí.
- **Don't** báo gửi form thành công khi chưa có kênh tiếp nhận thật phản hồi OK ở production.
- **Don't** làm tràn chiều rộng màn hình mobile `360px–390px` ở thanh điều hướng hoặc thanh CTA đáy.
