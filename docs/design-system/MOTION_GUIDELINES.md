# Motion Guidelines — đề xuất
Motion phục vụ feedback, không tăng thưởng hoặc thay đổi logic thời gian.

| Interaction | Duration | Easing/behavior |
|---|---:|---|
| Press | 100ms | opacity/translate nhỏ, không bounce kéo dài |
| State feedback | 160ms | color/opacity; thông tin xác nhận luôn có chữ |
| Panel / sheet | 220ms | ease-out; sheet translateY + fade |
| Confirm dialog | 180ms | fade/translate nhỏ; focus ngay |
| Placement rotate/move | immediate geometry | preview 90° snapped; không delay validation |
| Coin | 160ms highlight trên confirmed | số đổi khi commit, không count-up tạo số dư giả |
| Pending | non-blocking visual indicator | label “Đang xử lý…”, không countdown bịa |
| NPC walking / idle / order / sit / leave | TBD asset animation | visual-only, không quyết định bán hàng |

Easing chuẩn cubic-bezier(.2,.8,.2,1). Respect prefers-reduced-motion → 0ms transitions, thay NPC decorative movement bằng pose hoặc tối giản nếu cần; business vẫn 24/24. Không flash mạnh, shake liên tục, camera lắc, pop-up ép mua. Không hủy giao dịch khi animation dừng. Animation frame count, tốc độ di chuyển, performance budget cần thử ở TASK-005/006, không phải mechanic.


## Delta v0.9 (ưu tiên hơn ghi chú lịch sử nếu mâu thuẫn)
Owner yêu cầu UI element đồng bộ concept và Simple NPC Animation. Review HF01–HF06 cùng chi tiết DS chưa duyệt. Tham chiếu docs/high-fidelity/GAME_UI_KIT.md, docs/art/NPC_ANIMATION_CATALOG.md và docs/art/ANIMATION_HANDOFF.md. Giữ nguyên token base, component contract và luật chơi. Không production asset hay animation phức tạp trong MVP. TASK-004D.1 đã mở để review; D.2 chờ duyệt.
