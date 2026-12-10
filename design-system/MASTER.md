# Design System Master — An Tín Tax

> Sinh từ `ui-ux-pro-max` và áp dụng ràng buộc PO (Mục 4.1.5 PRD): Light mode mặc định, giữ wordmark `an tín.`, giữ màu thương hiệu `#0B2545` & `#0F766E`, font `Be Vietnam Pro` + `Noto Sans`, tiếng Việt, mobile-first.

## 1. Pattern & Style
- **Pattern:** Trust & Authority + Conversion (Hero uy tín → Proof → Dịch vụ → Công cụ tính → Cổng khách hàng → Bảng giá → Quy trình & Lịch thuế → FAQ → CTA).
- **Style:** Accessible & Ethical — card phẳng, viền mảnh (`1px solid #e2e8f0`), bóng nhẹ, bo góc `12px–24px` (card) và `8px–11px` (input), không gradient rực, không emoji làm icon.

## 2. Color Tokens (WCAG 2.2 AA >= 4.5:1)
- `--color-brand-navy`: `#0B2545` (Chữ tiêu đề, header card tối, CTA phụ)
- `--color-brand-teal`: `#0F766E` (CTA chính, nhấn, focus ring; trắng trên `#0F766E` đạt 5.47:1)
- `--color-brand-teal-hover`: `#115E59`
- `--color-on-dark-accent`: `#5EEAD4` (Nhãn eyebrow trên nền `#0B2545`)
- `--color-bg`: `#FFFFFF`
- `--color-bg-subtle`: `#F6F9FC`
- `--color-text`: `#0B2545` / `#334155`
- `--color-text-muted`: `#475569` / `#64748B`
- `--color-warning`: `#B45309`
- `--color-error`: `#B42318`

## 3. Typography
- **Font:** `Be Vietnam Pro` (`next/font/google`, subsets `vietnamese`, `latin`), fallback `Noto Sans`.
- **Numbers:** `font-variant-numeric: tabular-nums` cho mọi số tiền, phần trăm, thuế.
- **Scale:** Body `16px` mobile (`14–15px` card copy), `h1` `clamp(32px, 5vw, 58px)`.

## 4. Interaction & Accessibility
- Touch targets >= `44×44px`.
- Focus ring: `2px solid #0F766E; outline-offset: 2px`.
- `prefers-reduced-motion: reduce` tắt transition/animation.
- Icons: `lucide-react` đồng bộ (`strokeWidth={1.75}` mặc định).
