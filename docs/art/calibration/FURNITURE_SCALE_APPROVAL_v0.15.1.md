# Furniture scale — v0.15.1
16/12/2026 · Owner feedback: ghế uống cà phê và ghế công viên quá nhỏ trong cảnh khởi nghiệp. Owner xác nhận “ok rồi tiếp tục đi”.

**Approved — điều chỉnh tỷ lệ hiển thị của hai loại ghế**, không suy diễn phê duyệt AC01–AC06 hoặc TC01–TC04 tổng thể.
| Asset | Hệ số cũ | Hệ số đã duyệt | Kích thước hiển thị ước tính mới |
|---|---:|---:|---|
| world.stool.a (hai ghế nhựa đỏ) | 1 | 1.20 | W81 × H72 logical px |
| world.park.bench | 1 | 1.45 | W134.1 × H112.4 logical px |

Manifest hiện hành: `assets/technical_v015/manifest.v0.15.1.json`. Không resample PNG/atlas, không thay vật thể, vị trí, điểm neo nền, footprint ghế 1×1, NPC hoặc luật chơi. Scale bóng theo hệ số; hiệu chỉnh seat mark ghế đỏ y=0.29×chiều cao sprite, x không đổi; pose ngồi dùng hip anchor và tỷ lệ mới (tiếp xúc chân/ghế cần kiểm ở art production). Logical px không phải kích thước vật lý.

Review cảnh chính thức: `design/TECHNICAL_ASSET_REVIEW_v0.15.1.html`; so sánh trước/sau: `design/FURNITURE_SCALE_COMPARISON_v0.15.1.png`. Giữ bản v0.15 để truy vết. QA: 20/20 logic DOM/canvas mock của bản tích hợp; không phải kiểm thử browser thật. Script `qa/technical_v0151/integrate_approved.py` và `check_approved.js`.
