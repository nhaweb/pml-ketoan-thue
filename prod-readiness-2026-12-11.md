# Production Readiness Review — PML Tax (thuế kế toán)
**Ngày:** 2026-12-11 (UTC+7) · **Người review:** BA bot · **Yêu cầu:** Nhat (pt132u) — "review tính đúng đắn & đủ chức năng để lên production chưa"
**Đối tượng đã test:**
- **[LOCAL-NGROK]** https://mulch-molecular-pulp.ngrok-free.dev — máy Nhat, `next dev` (Next 16.4.6 Turbopack), code mới nhất (22 URL sitemap).
- **[PROD-VERCEL]** https://thue-hub.vercel.app — bản build production đang public (19 URL sitemap, **cũ hơn** local ~1 ngày). *Mới phát hiện: hôm qua (12-10) URL này còn 404, giờ đã 200.*

Không sửa code site. Đúng 1 lần gửi thử (API, trên LOCAL-NGROK): tên "TEST BA - vui lòng bỏ qua" → server trả `mode:"dev-log"`, "Chế độ dev: chưa gửi tới kênh nào" (id 96bed517…) → **không có người nhận thật**. Không gửi thêm lên PROD-VERCEL (chỉ test payload sai/trống → 400 + thông báo tiếng Việt).

---
## 0. KẾT LUẬN: ❌ NO-GO (chưa nên chạy production / quảng bá)

Lý do chính (5 blocker, chi tiết §1):
1. **Form không gửi lead đi đâu** (mode `dev-log`) — khách điền xong là mất; UI còn hiện chữ "Chế độ dev / Mã tham chiếu dev".
2. **Bản PUBLIC trên Vercel đang hiển thị MST giả `0318456789` + "GCN ĐLT số 1245/GP-ĐLT" (footer + JSON-LD)**, hotline/Zalo/email/địa chỉ vẫn là số giả — rủi ro pháp lý (mạo danh giấy phép đại lý thuế) và đang index được (không có noindex).
3. **Số liệu thuế SAI trên trang khách thấy**: biểu TNCN (bậc 2 = 10% chứ không phải 15%; bậc 3 = 20% chứ không phải 25%) → máy tính TNCN + bài viết sai; trang Hộ kinh doanh (local) nói "500 triệu từ 01/07/2026, trước đó 200 triệu" — sai; ước tính HKD tính GTGT chỉ trên phần vượt 500tr — sai.
4. **Mobile: header rộng 427px** → nút menu (☰) và thanh CTA bị tràn khỏi màn hình < 427px (iPhone 12–15 = 390px) — **không bấm được menu** (đã tái hiện trên PROD-VERCEL).
5. **Deploy lệch**: PROD-VERCEL cũ hơn code local (thiếu 3 trang dịch vụ, còn MST/GCN giả, máy tính TNCN sai); local qua ngrok `next dev` **không hydrate** → menu/FAQ/form/máy tính không tương tác được (xem §3.1) nên không dùng để demo cho khách.

Điều kiện đủ để GO: xử lý hết mục B-01…B-08 (bảng §1) + Nhat cung cấp dữ liệu thật (§6). Ước lượng: 1–2 ngày dev nếu có dữ liệu thật và quyết định kênh nhận lead.

---
## 1. BLOCKER (phải xong trước khi go-live)

| ID | Vấn đề | Bằng chứng | Cách sửa (AC ngắn) | Spec |
|---|---|---|---|---|
| **B-01** | Lead API chỉ ghi log (`mode:"dev-log"`), không gửi email/webhook/DB. UI hiển thị "Chế độ dev" thay vì chuyển `/cam-on`. | POST `/api/leads` (payload hợp lệ, nhãn TEST BA) → `200 {"ok":true,"id":"96bed517-…","mode":"dev-log","message":"Chế độ dev: chưa gửi tới kênh nào."}` (file `raw3/test_submit.txt`). Code `lead-form.tsx` L136–141 (nhánh dev-log). **Chưa xác minh được mode trên PROD-VERCEL** (không gửi thêm vì giới hạn 1 lần test). | Chọn ≥1 kênh (Email Resend/SMTP, Telegram bot, Google Sheet/webhook, hoặc Supabase). Prod KHÔNG bao giờ trả `dev-log`; nếu thiếu env → trả 503 + thông báo gọi hotline. Test E2E nhận được lead trong ≤1 phút. | M-01 (chưa xong) |
| **B-02** | MST giả + số GCN giả hiển thị công khai trên PROD-VERCEL (footer "MST 0318456789 · GCN ĐLT số 1245/GP-ĐLT") và trong JSON-LD `taxID`. Hotline `1900 633 668`, `zalo.me/1900633668`, `hello@pml.tax`, địa chỉ Q3 vẫn `verified:false` (placeholder). | `curl https://thue-hub.vercel.app/` → chứa `0318456789`, `GCN ĐLT số 1245/GP-ĐLT`. Local đã ẩn (`site.taxCode.show:false`) nhưng chưa deploy. `content/site.ts` cờ `verified:false` + TODO(Nhat). | Redeploy bản local ngay (hoặc tạm đặt noindex/bảo vệ mật khẩu cho Vercel đến khi có dữ liệu thật). Nhat điền dữ liệu thật; build prod **fail** nếu còn `verified:false` hiển thị ra UI. | M-03 (một phần), M-08 |
| **B-03** | Biểu thuế TNCN SAI. Luật 109/2025/QH15 Điều 9: 5% (≤10tr) · **10%** (10–30tr) · **20%** (30–60tr) · 30% (60–100tr) · 35% (>100tr). Site dùng 5/**15**/**25**/30/35. | Máy tính (PROD-VERCEL, test Playwright `pit_prod.json`): 80tr/2 NPT/BH 8,4tr → site **6.925.000đ**, đúng **5.240.000đ** (+1.685.000đ, +32%); 150tr/0 NPT → site 29.562.500đ, đúng 27.062.500đ. Bài `/tin-tuc/diem-moi-thue-tncn-2026-giam-tru-15-5-trieu` cũng ghi 15%/25%. | Sửa `lib/tax/rules.ts` tiers → 0.05/0.10/0.20/0.30/0.35; sửa bài viết; đặt `verified:true`; thêm unit test 3 ca ở §4. | **M-12 (mới)** |
| **B-04** | Nội dung HKD sai/lỗi thời (LOCAL; PROD chưa có máy tính HKD): (a) "500tr áp dụng từ 01/07/2026, trước đó 200tr" — đúng: **500tr áp dụng từ kỳ tính thuế 2026 (01/01/2026)**; (b) máy tính HKD tính GTGT = tỷ lệ × (doanh thu − 500tr) — đúng: **GTGT = tỷ lệ × TOÀN BỘ doanh thu** (chỉ TNCN được trừ 500tr); ví dụ 650tr bán hàng: site 2.250.000đ, đúng 6.500.000 + 750.000 = **7.250.000đ**; (c) thiếu nhóm cho thuê tài sản/BĐS (GTGT 5% + TNCN 5%), đại lý bảo hiểm/xổ số/đa cấp (TNCN 5%); (d) thiếu phương pháp "15% × (doanh thu − chi phí)" và nghĩa vụ "thông báo doanh thu trước 31/01" cho HKD ≤500tr. | `/ho-kinh-doanh` (ngrok); `lib/tax/hkd.ts`; nguồn: NĐ 68/2026/NĐ-CP Điều 3, 4, 8, 10 (xem §2). | Bỏ lựa chọn "Trước 01/07/2026"; sửa công thức; bổ sung nhóm ngành + phương pháp lợi nhuận; hoặc giữ cờ `FEATURE_HKD_ESTIMATE=off` trên prod tới khi có người duyệt (PROD hiện đang off — OK). | **M-13 (mới)**, S-02 |
| **B-05** | Mobile header tràn ngang: header rộng 427px; nút ☰ ở x=383–427 khi viewport 390 (và 360). Mọi trang cuộn ngang (`scrollWidth 427 > 390`). Thanh CTA đáy (`fixed inset-x-0`) cũng rộng 427. | PROD-VERCEL: Playwright 390×844 & 360×740 → `menuBtn.x=383`, click timeout (nằm ngoài viewport); 430px thì mở được menu. Ảnh: `shots2/lien-he_mobile.png`, `shots2/prod_home_390.png`. 24/24 trang mobile bị. | Header `min-w-0`, logo rút gọn ("pml." + ẩn "TAX & ACCOUNTING" <400px), nút "Nhận báo giá" thu gọn/ẩn ở <420px (đã có thanh CTA đáy); `overflow-x: clip` chỉ làm lưới an toàn. Kiểm 320/360/375/390/414/430. | **M-14 (mới)** |
| **B-06** | Deploy lệch & quy trình: PROD-VERCEL cũ hơn local; local chạy `next dev` qua ngrok không hydrate. | PROD sitemap 19 URL vs local 22 (thiếu `thay-doi-giay-phep`, `quyet-toan-tncn-ca-nhan`, `ho-tro-giai-trinh-thue`). Local: `window.__next_f.length=0`, không có `__reactFiber`, nút menu/FAQ không phản hồi (HMR WS `/_next/hmr` 503 qua ngrok; không tái hiện trên PROD). | Deploy lại từ `main` (GitHub banxavi → Vercel). Preview cho khách dùng Vercel Preview URL hoặc `next build && next start` + ngrok, **không** dùng `next dev`. Thêm `allowedDevOrigins` nếu vẫn dùng dev qua ngrok. | **M-15 (mới)** |
| **B-07** | Chính sách bảo mật viện dẫn **Nghị định 13/2023/NĐ-CP đã hết hiệu lực**; từ 01/01/2026 áp dụng Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 + NĐ 356/2025/NĐ-CP. Chính sách còn nêu "phân tích truy cập", "băm IP", "gửi thông báo phản hồi" chưa tồn tại trong sản phẩm. | `/chinh-sach-bao-mat` (tiêu đề "PHÁP LÝ · NGHỊ ĐỊNH 13/2023/NĐ-CP"). | Viết lại cơ sở pháp lý + mục xử lý đúng với thực tế vận hành (kênh nhận lead, nơi lưu, thời hạn, quyền chủ thể, đầu mối liên hệ); luật sư/đối tác pháp lý duyệt. | M-11 (sửa) |
| **B-08** | Lịch thuế: mốc **tạm nộp TNDN quý** sai 2/4 quý + nguồn trích dẫn lỗi thời. Site: Q2 30/07/2026, Q3 30/10/2026 (Q1 04/05, Q4 01/02/2027 đúng do dời ngày nghỉ). Đúng (NĐ 252/2026 Điều 24): **ngày cuối cùng của tháng đầu quý sau** → Q2 31/07, Q3 31/10→dời **02/11/2026**. Nguồn ghi "Luật QLT 38/2019/QH14 Điều 44" (đã thay bằng Luật 108/2025/QH15 từ 01/07/2026 + NĐ 252/2026/NĐ-CP). Cảnh báo "80% cần đối chiếu" đã có thể bỏ (NĐ 252 Điều 24: ≥80% quyết toán). | `/lich-thue` (ngrok) dòng "Quý 2/2026 … 30/07/2026", "Quý 3/2026 … 30/10/2026"; `lib/tax/deadlines.ts` (`day: 30`). | `rule: {type:'quarterly', endOfMonth:true, monthOffset:1}` cho TNDN; cập nhật `source`, `verified:true`; cập nhật holiday list 2027. | **M-16 (mới)** (S-03) |

---
## 2. KIỂM CHỨNG NỘI DUNG THUẾ (đối chiếu nguồn chính thống)

| # | Nội dung trên site | Kết luận | Nguồn |
|---|---|---|---|
| 1 | Giảm trừ gia cảnh 15,5tr/tháng (bản thân), 6,2tr/người phụ thuộc, từ kỳ tính thuế 2026 | ✅ ĐÚNG | Luật TNCN 109/2025/QH15 Điều 10; EzTax tổng hợp: https://eztax.com.vn/huong-dan/ca-nhan/cach-tinh-thue-tncn-tien-luong-2026 |
| 2 | Biểu TNCN lũy tiến 5 bậc: 5/**15**/**25**/30/35 | ❌ SAI bậc 2 & 3 (đúng 10% & 20%); 3 bậc còn lại đúng; số bậc & ngưỡng 10/30/60/100tr đúng | Luật 109/2025/QH15 Điều 9: https://xaydungchinhsach.chinhphu.vn/chi-tiet-bieu-thue-thu-nhap-ca-nhan-luy-tien-tung-phan-119260327091407544.htm ; https://vanban.org/van-ban/luat-thue-thu-nhap-ca-nhan-2025-109-2025-qh15/dieu-9 |
| 3 | Ngưỡng doanh thu HKD không chịu thuế 500tr/năm | ✅ số đúng · ❌ **mốc áp dụng sai** ("từ 01/07/2026", "trước đó 200tr"): thu nhập từ kinh doanh/tiền lương áp dụng từ kỳ tính thuế 2026 | Luật 109/2025 Điều 29 khoản 2: https://thuvienphapluat.vn/ma-so-thue/phap-luat-thue/tu-ngay-01012026-ho-kinh-doanh-co-doanh-thu-hang-nam-duoi-500-trieu-dong-se-duoc-mien-thue-tncn-co--217800.html ; NĐ 68/2026/NĐ-CP Điều 3–4 |
| 4 | Bỏ thuế khoán từ 01/01/2026 | ✅ ĐÚNG | NQ 198/2025/QH15 Điều 10 khoản 6: https://luatthienanminh.vn/cap-nhat-chinh-sach-thue-doi-voi-ho-kinh-doanh-tu-01-01-2026/ |
| 5 | Tỷ lệ HKD: phân phối 1% GTGT+0,5% TNCN; dịch vụ/xây dựng không NVL 5%+2%; sản xuất/vận tải/ăn uống/xây có NVL 3%+1,5%; khác 2%+1% | ✅ ĐÚNG (thiếu nhóm cho thuê BĐS 5%+5% và đại lý bảo hiểm/xổ số/đa cấp TNCN 5%) | NĐ 68/2026/NĐ-CP: https://thuvienphapluat.vn/phap-luat-doanh-nghiep/bai-viet/bang-tra-cuu-ty-le-thue-ho-kinh-doanh-2026-theo-tung-nganh-nghe-theo-nghi-dinh-682026nd-cp-19602.html |
| 6 | Cách tính HKD: GTGT trên phần vượt 500tr | ❌ SAI. GTGT = tỷ lệ % × doanh thu (cả năm, khi >500tr); TNCN = tỷ lệ × (doanh thu − 500tr) | NĐ 68/2026 Điều 3 khoản 2, Điều 4 khoản 3 (toàn văn: https://thuvienphapluat.vn/van-ban/Doanh-nghiep/Nghi-dinh-68-2026-ND-CP-chinh-sach-thue-va-quan-ly-thue-doi-voi-ho-kinh-doanh-ca-nhan-kinh-doanh-685358.aspx) ; https://xaydungchinhsach.chinhphu.vn/huong-dan-xac-dinh-thue-gia-tri-gia-tang-va-thue-thu-nhap-ca-nhan-119260317105603618.htm |
| 7 | Mốc kê khai HKD: Q1 04/05/2026, Q2 31/07/2026, Q3 02/11/2026, Q4 01/02/2027 | ✅ ĐÚNG (khai quý: ngày cuối tháng đầu quý sau, dời khi trùng nghỉ) | NĐ 68/2026 Điều 8 khoản 3; https://thuvienphapluat.vn/phap-luat/ho-tro-phap-luat/han-nop-to-khai-thue-quy-12342026-doi-voi-ho-kinh-doanh-ca-nhan-kinh-doanh-theo-nghi-dinh-682026ndc-257488.html |
| 8 | Thuế suất TNDN 15% / 17% / 20% (nhãn site: "mức tham khảo, cần đối chiếu") | ✅ ĐÚNG và đã chính thức: ≤3 tỷ 15%; >3–50 tỷ 17%; >50 tỷ 20% (theo tổng doanh thu năm trước liền kề). Nên bỏ chữ "cần đối chiếu" + tự gợi ý theo doanh thu | Luật TNDN 67/2025/QH15 Điều 10 (hiệu lực 01/10/2025): https://congbao.chinhphu.vn/van-ban/luat-so-67-2025-qh15-45557.htm ; NĐ 320/2025/NĐ-CP Điều 11 |
| 9 | Khai GTGT/TNCN tháng: ngày 20; quý: cuối tháng đầu quý sau | ✅ ĐÚNG (nguồn nên đổi sang Luật 108/2025 + NĐ 252/2026) | NĐ 252/2026/NĐ-CP Điều 10: https://smartacc.vn/blog/thoi-han-nop-ho-so-khai-thue-tu-01-07-2026-nghi-dinh-252-2026 |
| 10 | Quyết toán TNDN: cuối tháng thứ 3 (31/03); TNCN cá nhân tự QT: cuối tháng thứ 4 (30/04) | ✅ ĐÚNG | NĐ 252/2026 (cùng nguồn #9) |
| 11 | Tạm nộp TNDN quý: ngày 30 | ❌ SAI 2/4 quý — đúng là ngày cuối tháng đầu quý sau (31/07, 31/10…); tổng 4 quý ≥80% số QT: ✅ đã chính thức | NĐ 252/2026 Điều 24: https://thuvienphapluat.vn/ma-so-thue/bai-viet/quy-dinh-ve-tam-nop-thue-tndn-theo-nghi-dinh-2522026ndcp-228449.html |
| 12 | Nguồn "Luật QLT 38/2019/QH14 Điều 44" | ⚠️ LỖI THỜI từ 01/07/2026 (Luật QLT 108/2025/QH15) | https://congbao.chinhphu.vn/van-ban/luat-so-108-2025-qh15-468670/61635.htm |
| 13 | GTGT khấu trừ lựa chọn 10% / 8% / 5% | ✅ 8% hợp lệ nhưng **chỉ đến hết 31/12/2026** (NQ 204/2025/QH15); từ 01/01/2027 về 10% nếu không gia hạn → hiện còn ~20 ngày | https://thuvienphapluat.vn/phap-luat/ho-tro-phap-luat/giam-thue-gtgt-tu-10-xuong-8-den-khi-nao-nghi-quyet-204-giam-thue-gtgt-2-tu-10-xuong-8-co-gia-han-k-305682.html |
| 14 | BHXH người lao động 10,5% (mặc định máy tính TNCN: 35tr → 3.675.000đ) | ✅ ĐÚNG (8% BHXH + 1,5% BHYT + 1% BHTN); NSDLĐ 21,5%. Site **không** niêm yết mức BHXH khác. Lương cơ sở 2,53tr từ 01/07/2026 (NĐ 161/2026) — cần khi làm công cụ Gross↔Net (S-01) | https://thuvienphapluat.vn/lao-dong-tien-luong/bang-ty-le-dong-bhxh-bhyt-bhtn-cua-nguoi-lao-dong-va-doanh-nghiep-nam-2026-59302.html |
| 15 | HĐĐT HKD: bài viết nói chung "hóa đơn từ máy tính tiền (nếu thuộc đối tượng)" | ✅ không sai; nên nêu rõ: doanh thu GTGT ≥1 tỷ/năm **bắt buộc** HĐĐT có mã/từ máy tính tiền kết nối; 500tr–1 tỷ không bắt buộc | NĐ 68/2026 Điều 8 khoản 5: https://xaydungchinhsach.chinhphu.vn/huong-dan-khai-thue-tinh-thue-va-su-dung-hoa-don-119260309113415826.htm |
| 16 | Chính sách bảo mật dẫn NĐ 13/2023/NĐ-CP | ❌ HẾT HIỆU LỰC từ 01/01/2026 → Luật BVDLCN 91/2025/QH15 + NĐ 356/2025/NĐ-CP | https://www.pwc.com/vn/vn/publications/legal-news-brief/20260128-new-rules-personal-data-protection.html ; https://vanban.chinhphu.vn/?docid=216387&pageid=27160 |
| 17 | `FEATURE_HEALTH_EDU_DEDUCTION` (giảm trừ y tế/giáo dục) tắt, `verified:false` | ⚠️ đúng khi để tắt; chưa có nguồn nên không hiển thị | — |

**Ca kiểm thử chuẩn cho máy tính TNCN (đúng theo Luật 109/2025)** — dùng làm unit test:
| Thu nhập tháng | NPT | BH bắt buộc | TN tính thuế | Thuế đúng | Site hiện tại |
|---|---|---|---|---|---|
| 35.000.000 | 1 | 3.675.000 | 9.625.000 | 481.250 | 481.250 (đúng, vì chỉ bậc 1) |
| 80.000.000 | 2 | 8.400.000 | 43.700.000 | **5.240.000** (0,5tr+2tr+2,74tr) | 6.925.000 ❌ |
| 150.000.000 | 0 | 15.750.000 | 118.750.000 | **27.062.500** (0,5+2+6+12+6,5625tr) | 29.562.500 ❌ |

Placeholder / dữ liệu giả còn lại: hotline `1900 633 668`, `zalo.me/1900633668`, `hello@pml.tax`, địa chỉ "Tầng 5, 128 Nguyễn Thị Minh Khai, Quận 3", tên pháp nhân "Công ty TNHH Tư vấn Thuế & Kế toán PML" (`verified:false`), MST/GCN (giả; local đã ẩn, PROD chưa). Testimonial/case study đang "Ví dụ minh họa" — build production **tự ẩn** (`process.env.NODE_ENV==='production'` + `verified`) ✓ (PROD không hiện). Typo/lorem: không thấy lorem. Còn: bài "Checklist 5 bước…" chỉ có 2 bước (thiếu 3); tên sự kiện/khóa `antin:estimator`, `antin_cookie_consent` còn thương hiệu cũ.

---
## 3. CHỨC NĂNG & KỸ THUẬT

### 3.1 Crawl & hành vi
| Hạng mục | Kết quả | Bằng chứng |
|---|---|---|
| Route | 24 URL 200 trên LOCAL (sitemap 22 + `/cam-on`, `/cong-khach-hang`); 0 link nội bộ gãy. `/faq`, `/tuyen-dung`, `/favicon.ico`, `/manifest.webmanifest` → 404 (không được link) | `raw2/crawl.json`, `pw1.json` |
| 404 | ✅ Trang 404 có thương hiệu ("Không tìm thấy trang") + header/footer | curl `/khong-ton-tai` |
| Ảnh | ✅ 0 ảnh lỗi/48 lượt đo; alt đủ (0 thiếu) | `pw1.json` |
| Console | LOCAL chỉ có lỗi WebSocket HMR 503 (artifact ngrok+dev). **PROD-VERCEL: 0 lỗi console, 0 request fail** | `pw_prod.py` |
| Hydration | LOCAL-ngrok: **không hydrate** (menu/FAQ không đổi trạng thái, `__next_f=0`). PROD-VERCEL: hydrate bình thường (React fiber có, menu mở được ở ≥430px) | `pw3f.py`, `pw_prod2.py` |
| Menu mobile | ❌ ☰ ngoài màn hình ≤414px (B-05) | `shots2/menu_open_390b.png` |
| tel/zalo/mailto | `tel:1900633668`, `https://zalo.me/1900633668`, `mailto:hello@pml.tax` hoạt động về mặt link nhưng **là số/địa chỉ giả** (B-02) | `raw2/page_lien-he.html` |
| Form — validation (client, PROD) | ✅ Tiếng Việt: "Vui lòng nhập họ tên." · "Vui lòng nhập số điện thoại hoặc Zalo." · "Số điện thoại không hợp lệ (VD: 0901234567)." · "Email chưa đúng định dạng." · "Vui lòng đồng ý chính sách bảo mật & xử lý dữ liệu." Không POST khi lỗi | `pw_prod3.py`, `shots2/prod_form_errors.png` |
| Form — validation (server) | ✅ API trả 400 + `fieldErrors` tiếng Việt (đã sửa so với 12-10: trước trả tiếng Anh). GET → 405. Không có header CORS mở | curl `/api/leads` |
| Form — gửi | ❌ B-01 (`dev-log`). Honeypot `website`, `formStartedAt` có. **Chưa có** rate-limit/captcha (chưa xác minh trên server) | — |
| `/cam-on` | Trang tồn tại (noindex + robots disallow); **không bao giờ đến được ở mode dev-log** | — |
| Máy tính TNCN | ❌ B-03 (bậc 2–3 sai); CIT/VAT: toán đúng theo công thức (doanh thu−chi phí)×thuế suất; VAT khấu trừ/trực tiếp OK; giá trị mặc định hợp lý | `pit_prod.json`, `lib/tax/cit.ts`, `vat.ts` |
| Nút "Gửi kết quả cho chuyên viên" | ⚠️ đẩy `invoices=số NPT`, `fee=tiền thuế` vào lead → banner hiển thị "N hóa đơn · tiền" sai ngữ nghĩa | `calculators.tsx` |
| Lịch thuế | ✅ logic ngày làm việc/ICS có; ❌ B-08; dữ liệu nghỉ lễ chỉ 2026 (2 ngày âm lịch, chưa có nghỉ bù/2027) | `lib/tax/holidays.ts` |

### 3.2 Hiệu năng (PROD-VERCEL, Playwright; mobile = 4× CPU + 1,6 Mbps/150 ms)
| Trang | LCP desktop | LCP mobile (throttle) | CLS | Ghi chú |
|---|---|---|---|---|
| `/` | 1,92 s (ảnh hero) | **9,8 s** | 0,022 | hero JPG 624 KB, `accounting-desk.png` **1,5 MB**, OG 883 KB; ảnh phục vụ nguyên bản (`/images/…`, không qua `/_next/image`) |
| `/bang-gia` | 1,48 s | 2,3 s | 0 | |
| `/lien-he` | 1,54 s | 1,7 s | 0 | |
| bài viết | 1,38 s | 1,7 s | 0 | |
Chưa chạy Lighthouse đầy đủ (không có trong box) — đo LCP/CLS bằng PerformanceObserver. → S-12.

### 3.3 SEO / bảo mật / pháp lý
| Hạng mục | LOCAL-ngrok | PROD-VERCEL |
|---|---|---|
| canonical / og:url / og:image / JSON-LD url | ❌ `http://localhost:3000` | ✅ `https://thue-hub.vercel.app` (cần đổi sang domain thật khi mua) |
| sitemap.xml / robots Sitemap | ❌ localhost, 22 URL | ✅ 19 URL, đúng domain; robots disallow `/api/`, `/cam-on`, `/cong-khach-hang` |
| `x-robots-tag: noindex, nofollow` | có (ngrok) | **không** → site giả-dữ-liệu đang index được |
| title/description/h1 duy nhất, JSON-LD (Organization/FAQ/Offer/Breadcrumb/BlogPosting) | ✅ | ✅ (nhưng `taxID` giả trong JSON-LD, B-02) |
| Header bảo mật | HSTS, nosniff, referrer-policy, permissions-policy ✅; **thiếu CSP, X-Frame-Options/frame-ancestors**; `x-powered-by: Next.js` lộ | HSTS/nosniff/referrer/permissions ✅; **thiếu CSP & X-Frame-Options** (không thấy `x-powered-by`) |
| favicon | `icon.svg`, `apple-icon.png`, `icon-*-32x32.png` ✅; `/favicon.ico` 404 (nhỏ) | idem |
| Analytics | **không cấu hình** (không có GA ID; `trackEvent` chỉ gọi `window.gtag`) | idem |
| Cookie | Banner có; ⚠️ `useState('accepted')` ban đầu → khi có GA ID, script có thể nạp **trước** khi người dùng chọn | idem |
| Env/flag leak | Không thấy secret trong bundle (chỉ tên cờ `FEATURE_HEALTH_EDU_DEDUCTION`); source map dev public (chỉ dev) | `.js.map` trả 403 (không lộ source) ✅ |
| Chính sách bảo mật / Điều khoản | có, ngày hiệu lực 10/12/2026; ❌ B-07 | |
| Cổng khách hàng | "Bản xem trước" dữ liệu mẫu, gắn nhãn demo, robots chặn ✅ — nên ẩn khỏi nav chính khi go-live | |
| thue-hub.vercel.app | — | **200** (hôm 12-10 còn 404) — bản build cũ, xem B-02/B-06 |

### 3.4 Typography UI-01 (so với 12-10, LOCAL, 1440px)
| Chỉ số | 12-10 | 12-11 |
|---|---|---|
| Nút text < 12px | 94 | **4** |
| Text < 14px | 78 % | **44 %** |
| Median chữ thân (p/li) | 12 px | **14 px** |
| H1 desktop / mobile | 58 / 36 | 56 / 36 |
→ UI-01 đã áp dụng **một phần** (min 12px đạt; mục tiêu thân bài 16px, min 14px chưa đạt). Tương phản: không còn lỗi AA đáng kể (4 mục sát 4,5:1).

---
## 4. SHOULD-FIX (trước hoặc ngay sau go-live)
| ID | Mục | Spec |
|---|---|---|
| SF-01 | Tối ưu ảnh: bật `next/image` optimizer (bỏ `unoptimized`), WebP/AVIF, hero ≤120 KB, PNG 1,5 MB → ≤150 KB, OG ≤200 KB; mục tiêu LCP mobile ≤2,5 s | S-12 |
| SF-02 | Header bảo mật: CSP (report-only trước), `X-Frame-Options: DENY`/`frame-ancestors 'none'`, `poweredByHeader:false` | S-13 |
| SF-03 | Cookie consent: khởi tạo `pending`, chỉ nạp GA sau khi đồng ý; đổi khóa lưu `antin_cookie_consent`→`pml_cookie_consent`; cấu hình GA4/Plausible + sự kiện `lead_submit`, `click_call`, `click_zalo` | S-08 |
| SF-04 | Hoàn thiện bài "Checklist 5 bước" (đủ 5 bước) hoặc đổi tiêu đề | M-10 |
| SF-05 | Estimator → lead: gửi đúng ngữ nghĩa (loại công cụ + kết quả), banner không ghi "hóa đơn" cho TNCN | M-01 |
| SF-06 | Lịch thuế: dữ liệu nghỉ lễ 2027 + ngày nghỉ bù; thông báo "GTGT 8% đến hết 31/12/2026" trong máy tính | S-03 |
| SF-07 | Form: gắn id/label cho checkbox đồng ý; `<textarea>` cho ghi chú; no-JS fallback (`method="post"` hiện không có action) | M-04 |
| SF-08 | TNDN: bỏ nhãn "cần đối chiếu", gợi ý mức 15/17/20% theo doanh thu năm trước | M-13 |
| SF-09 | Rate-limit + captcha nhẹ (Turnstile) cho `/api/leads`; lưu IP băm đúng như chính sách | M-01 |
| SF-10 | Tên miền thật + `NEXT_PUBLIC_SITE_URL`; redirect `thue-hub.vercel.app` → domain chính | M-09 |
| SF-11 | Hoàn thiện UI-01 (thân bài 16px, min 14px) | UI-01 |

## 5. LATER
- Cổng khách hàng thật (auth + dữ liệu), thanh toán, đặt lịch, chat — giữ nguyên Phần D spec v0.1.
- Giảm trừ y tế/giáo dục (`FEATURE_HEALTH_EDU_DEDUCTION`) khi có hướng dẫn chính thức.
- Công cụ Gross↔Net đầy đủ (lương cơ sở 2,53tr từ 01/07/2026; trần BHXH 20× lương cơ sở).

## 6. Cần Nhat cung cấp / quyết định (không tự bịa)
1. Tên pháp nhân chính thức, **MST thật**, số **giấy phép/ĐKKD đại lý thuế (nếu có)** — hoặc xác nhận không hiển thị.
2. Hotline, số/OA Zalo, email, địa chỉ văn phòng thật (+ link Google Maps).
3. Kênh nhận lead (email nhận / Telegram / Google Sheet / Supabase) và người xử lý; thời hạn phản hồi cam kết.
4. Tên miền (vd. pml.tax?), ai quản lý DNS; GA4/Plausible ID.
5. Có cho **1 lần gửi thử thật** lên PROD-VERCEL (dán nhãn TEST) sau khi gắn kênh nhận lead để xác nhận E2E không?
6. Nội dung uy tín thật (testimonial có đồng ý, logo, ảnh đội ngũ) — hiện bị ẩn ở prod đúng ý.
7. Người duyệt pháp lý/thuế cho chính sách bảo mật và các bài viết/công cụ (BA đã đối chiếu nguồn công khai nhưng không thay thế ý kiến chuyên môn).

## 7. So sánh với 2026-12-10
**Đã cải thiện:** đổi thương hiệu PML Tax; thêm 5 trang (`/bang-gia`, `/lien-he`, `/ve-chung-toi`, `/cam-ket`, `/cam-on`) + 3 dịch vụ + 3 bài; floating CTA + thanh CTA mobile; honeypot, trường "Quy mô chứng từ", lỗi form/API **tiếng Việt**; title/description riêng từng trang; JSON-LD; sitemap/robots; MST/GCN giả đã gỡ (ở local); testimonial gắn nhãn minh họa và ẩn ở prod; portal gắn nhãn demo; TNDN có 15/17/20%; typography tăng (median 12→14px); 404 có thương hiệu; **đã có bản Vercel production** (canonical/sitemap đúng domain, không noindex).
**Chưa xong từ 12-10:** M-01 (lead thật), M-03 (dữ liệu thật), M-08 (nội dung uy tín thật), M-11 (pháp lý đúng luật), UI-01 hoàn chỉnh, analytics.
**Phát sinh mới:** B-03, B-04, B-05, B-06, B-08 (tìm thấy khi kiểm chứng).

## 8. Phụ lục — tệp bằng chứng
`/workspace/thue-ke-toan/` : `raw2/` (crawl, text từng trang), `raw3/src/` (source gốc từ source map: `lib/tax/*.ts`, `lead-form.tsx`, `calculators.tsx`, `cookie-notice.tsx`, `content/site.ts`), `raw3/test_submit.txt` (1 lần gửi thử), `raw4/` (HTML prod), `pw1.json`, `pw_prod*.py`, `perf_prod.json`, `pit_prod.json`, `shots2/*.png`, `t12-10/` (số đo cũ).
