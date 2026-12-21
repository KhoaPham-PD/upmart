# Visual QA — TASK-004D.2 Main Gameplay
16/12/2026 | v0.10 | Kiểm tra nội dung hình bằng quan sát, không phải browser/engine QA.

| Hạng mục | Desktop | Mobile |
|---|---|---|
| 1 xe cà phê gỗ, 2 ghế nhựa đỏ (1 có khách) | Pass | Pass |
| Cảnh công viên Việt Nam, đường vào plot, cây/bench ngoài plot | Pass về concept | Pass về concept |
| Plot nguyên vẹn trong default scene, không bị HUD/footer che | Pass | Pass |
| Snapshot: Tiền 67, Kho 40/120, Đang mở, tên quán mẫu | Pass | Pass |
| Tiền giấy xanh, không C/coin/gem/gold, không nút nạp | Pass | Pass |
| 5 tool đúng thứ tự: Xây dựng, Mua sắm, Kho, Menu, Báo cáo | Pass | Pass |
| Không energy, quest, level, gift, event, community, CTA thêm | Pass | Pass |
| Art direction/material, cùng loại xe/ghế/NPC/camera | Pass tại mức cảm quan | Pass tại mức cảm quan |
| Plot logic đúng chính xác 8×8, 2×1 cart, 1×1 ghế, path | Chưa test engine; ảnh không đo tile logic | Tương tự |
| Responsive touch, focus, actual safe area, font, contrast | Chưa browser test | Chưa device test |

Desktop raster 1672×941 (xấp xỉ 16:9), mobile raster 872×1804 (xấp xỉ portrait); kích thước mục tiêu thiết kế CSS là 1280×720, 390×844. Không phải render 1:1 ở các viewport. Mobile có HUD hai hàng và footer khá cao; vùng world còn đủ plot khi default. D.3 phải refit scene khi sheet mở và D.4 test 320/các viewport; không tự thêm zoom. Khác biệt nhỏ trong bố cục cảnh, spacing, màu và icon giữa các ảnh AI không phải thay đổi sản phẩm, phải chuẩn hóa bằng asset độc lập và layout/component chuẩn. Biểu tượng trạng thái và số dùng làm hình tham chiếu. Không có asset tách riêng, animation runtime, UI interaction, production scene, Figma hay game code.

Snapshot demo ledger: 100 - (41*2 + 14*1) + (7*5 + 4*7) = 67; kho 30+10=40. Không xác nhận timing hay forecast, không dùng ảnh làm dữ liệu. 
Previous v0.9.1: 77/77 file giữ lại, 68 unchanged byte-for-byte, 9 cập nhật tracking/decision/context/design review. Core GDD, MVP, economy, item catalog, building, UX core, simulation, base & visual tokens, ảnh gốc và Cash Kit đều nguyên byte. File JSON parse & ZIP integrity được kiểm khi đóng gói.
Gate: D.2 In Review; D.3 chờ Owner duyệt, production Not Ready.
