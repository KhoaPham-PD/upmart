# Design QA — v0.8

16/12/2026 | Kiểm chứng thiết kế & HTML review, không phải QA game/release.

## Contrast — tỉ lệ tính từ sRGB
Text thường mục tiêu 4.5:1, biên control/focus mục tiêu 3:1. Terracotta chỉ trang trí, không dùng chữ nhỏ không đạt contrast.

| Cặp token | Đo | Ngưỡng | Kết quả |
|---|---:|---:|---|
| ink / surface | 11.20:1 | 4.5:1 | Pass |
| muted / surface | 5.83:1 | 4.5:1 | Pass |
| ink / canvas | 9.40:1 | 4.5:1 | Pass |
| muted / canvas | 4.89:1 | 4.5:1 | Pass |
| onPrimary / primary | 6.19:1 | 4.5:1 | Pass |
| onPrimary / primaryHover | 8.11:1 | 4.5:1 | Pass |
| onPrimary / primaryPressed | 10.51:1 | 4.5:1 | Pass |
| onCoin / coin | 6.18:1 | 4.5:1 | Pass |
| success / successBg | 5.83:1 | 4.5:1 | Pass |
| warning / warningBg | 5.34:1 | 4.5:1 | Pass |
| error / errorBg | 5.66:1 | 4.5:1 | Pass |
| info / infoBg | 5.39:1 | 4.5:1 | Pass |
| disabledInk / disabledBg | 5.02:1 | 4.5:1 | Pass |
| controlBorder / surface | 4.02:1 | 3:1 | Pass |
| focus / surface | 6.05:1 | 3:1 | Pass |
| focus / canvas | 5.07:1 | 3:1 | Pass |

## Bảo toàn v0.7
- 49/49 file cũ được giữ. 39 file giữ nguyên byte; chỉ 10 file quản trị/handoff được thêm hoặc cập nhật phần v0.8. Core gameplay, economy, simulation, UX flow/state/screen inventory, playtest backlog giữ nguyên byte.
- Concept gốc khớp SHA-256 bản được duyệt; HTML nhúng bản JPEG thu nhỏ để review offline.
- JSON parse thành công.

## HTML review — static + JS logic
- HTML parse; ID duy nhất; ảnh nhúng; media queries compact/reduced-motion có mặt. Node với DOM stub kiểm tra JS gốc: bộ đếm/dự toán, xác nhận mở/đóng, reset, giới hạn ngân sách/kho, 0 số lượng. Pass.
- Chromium không khởi động vì thiếu executable thực tế; chưa render/kiểm tra viewport 1280×720, 390×844, 320×720, chưa xác nhận focus/Escape/overflow bằng browser. Để lại gate QA trực quan khi mở file.
- Demo không gửi giao dịch, không gọi máy chủ, không nhập tài khoản. Chưa kiểm chứng trình duyệt Safari/iOS, thiết bị thật, font file Be Vietnam Pro, screen reader, contrast overlay với scene động, asset sprite, motion thực tế và playtest.
- Chỉ kiểm tra component gallery; màn hình game hoàn chỉnh và kiểm thử full flow thuộc giai đoạn tiếp theo.

Gate: đủ deliverables để Owner review, DS01–DS07 pending. Không phải gate phát hành.
