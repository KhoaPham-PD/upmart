# Resume v0.29
Đọc GAME_PROJECT_CONTEXT.md, SESSION_HANDOFF.md, AGENTS.md, ART_LOCK.md, docs/DECISIONS.md và TASK-007F.6/technical spec. Review v0.29 tỷ lệ bà chủ/audio/voice trước tiếp tục FE. Không tự đổi D/E/U/V, map, NPC, giá; backend và hosting chưa triển khai.

# Resume v0.28
Đọc GAME_PROJECT_CONTEXT.md, SESSION_HANDOFF.md, AGENTS.md, ART_LOCK.md, docs/DECISIONS.md và TASK-007F.5/technical spec. Verify checkpoint. Review bản v0.28 shop và terrain; không tự mở rộng ownership, không đổi D/E/U/V hay art NPC. Frontend-first, chưa triển khai backend.

# Resume v0.27
Đọc GAME_PROJECT_CONTEXT.md, SESSION_HANDOFF.md, AGENTS.md, ART_LOCK.md, docs/DECISIONS.md, tasks/TASK-007F4-INDOOR-SHOP-PLAYER-TRAFFIC.md và docs/technical/FRONTEND_INDOOR_SHOP_TRAFFIC_v0.27.md. Verify checkpoint. Review v0.27 nội thất/mua số lượng/đặt và cafe FIFO trước FE next step. Không đổi luật D/E, art NPC, scope, stack hoặc triển khai BE/DB/Auth/hosting. QA/security tổng thể cuối.
 
# Resume v0.26
Đọc GAME_PROJECT_CONTEXT.md, SESSION_HANDOFF.md, AGENTS.md, ART_LOCK.md, docs/DECISIONS.md, tasks/TASK-007F3-EXPLORE-SERVICE-HARVEST-SHOP.md và docs/technical/FRONTEND_EXPLORE_HARVEST_v0.26.md. Verify checkpoint. Stage 5 frontend candidate v0.26: review Owner map/NPC/service/harvest/store before further development. Preserve old character/walk, 37 art hashes, price/demand and MVP. Cash timing trial only. No BE/DB/Auth/Hosting/P1/Gold/payment; final QA/Security later.

# Cập nhật 17/12/2026 — v0.25 / TASK-007F.2 Full-screen World & NPC
Owner xác nhận desktop 18–20 NPC, mobile 14–16, yêu cầu thực hiện ở đây không dùng Codex. TASK-007F.2: React+TS+Vite production build thành công (package-lock), HTML playable offline + dist, canvas toàn viewport, HUD overlays desktop/mobile, 4 hàng quán NPC bánh mì/nước mía/trái cây/hoa, 13 identity mới (8 người qua đường + 5 chủ quán, 8 rear view), 19 desktop/15 mobile, tuyến đi riêng + animation thử nghiệm; NPC gốc và core/motion v0.18.3, 37 ART_LOCK, D/E/U/V, Cash, economy, gateway và save schema giữ nguyên. New art review candidate, chưa duyệt final. 23/23 module tests, 4/4 browser viewport/interaction tests (19/15, full viewport, 5 panels, buy/settle/move/reload) + HTTP dist/reduced-motion smoke pass; headless not physical device; evidence qa/frontend_v025. Build-time adapter xử lý UMD browser branch, không sửa file gốc. Existing rotated cart/additional SKU world art calibration vẫn pending. Không có backend/auth/DB/server/deploy hay chi phí hạ tầng; QA & Security tổng thể vẫn sau FE/BE/DB/Auth/Hosting. Không P1/Gold/payment. Xem tasks/TASK-007F2-WORLD-NPC-UX-CHANGE.md và docs/technical/FRONTEND_WORLD_NPC_v0.25.md. Phiên bản dưới chỉ là lịch sử.
 
---

# Resume v0.24
Đọc GAME_PROJECT_CONTEXT.md, SESSION_HANDOFF.md, AGENTS.md, docs/DECISIONS.md, ART_LOCK.md và ART_VISUAL_APPROVAL_v0.24.json. Verify checkpoint. Giai đoạn 4 đã duyệt visual; Stage 5 TASK-007F.1 đang source implementation frontend/ React+TS+Vite, GameGateway/LocalGateway/session store và Canvas; 16 module checks pass, build blocked thiếu dependency/tsc, chưa browser/deploy. Tiếp tục build môi trường có deps + art world calibration/FE review. Giữ nguyên NPC/walk baseline v0.18.3 và v0.20 standalone; D/E/U/V/luật/scope unchanged; FE trước, chưa BE/DB/Auth/Hosting, QA & Security tổng thể cuối. Không tự mua/deploy hoặc mở P1/Gold/payment.
