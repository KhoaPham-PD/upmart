# Responsive Rules — đề xuất
U02 đã duyệt: desktop side panel, mobile bottom sheet. Breakpoints và số đo cụ thể dưới đây đề xuất. CSS px, không dùng bitmap cố định để làm toàn game.

| Vùng | Compact (<768) | Medium (768–1023) | Wide (≥1024) |
|---|---|---|---|
| Reference | 390×844, test 320 | tablet/landscape | 1280×720 |
| HUD | dòng tên/status, Coin và kho; wrap nếu cần | dòng hoặc 2 dòng | tối thiểu 56 cao, góc trên, không đè tooltip |
| Scene | phần còn lại, giữ camera cố định | phần còn lại | fit giữa; panel thu viewport |
| 5 tools | ngang 5 cột; label ngắn, 44 target, wrap icon+label | ngang | ngang ở đáy, không che plot |
| Panel | sheet max 65dvh; report/shop dài max 90dvh | sheet hoặc side nếu đủ 55% scene | phải 360px, max 40vw |
| Build | sheet/inspector max 35dvh, compact CTA | compact | panel phải; giữ toàn bộ plot |
| Dialog | full width nội dung, margin 16 | max 480 | max 480 |
| Safe area | padding max(16px, safe area); toolbar tránh home bar | tương tự | margin 16–24 |

- Không thay đổi góc camera, không thêm free camera. Refit scene theo viewport hữu dụng; không kéo méo 2:1. Nếu scene quá bé để chọn ô, giảm panel thành compact inspector; cần xác nhận cơ chế zoom riêng nếu muốn sau này.
- Scroll riêng trong sheet/panel; sticky CTA và header; keyboard mobile không che field/CTA. Không horizontal scroll ở 320, không khóa orientation. 
- Touch: tap chọn, kéo preview, explicit rotate/confirm; không hover-only. Desktop: keyboard focus, Enter confirm khi button focus; Escape cancel preview chưa gửi, không hủy server request.
- Review matrix: 320×568, 390×844, 844×390, 768×1024, 1280×720, 1440×900; browser zoom 200%; xử lý title dài, số dư lớn, font loading, lost network. Chưa kiểm thử game engine.
