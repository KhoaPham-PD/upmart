# UX handoff — TASK-004 kickoff
P0: 6 màn hình/overlay chính: gameplay HUD (Coin, kho, trạng thái, NPC); shop/build (SKU, giá, footprint, unlock, preview, rotate, commit); inventory (cà phê/sữa, sức chứa, mua/bỏ); menu/pricing (giá, cầu dự kiến, hiệu lực giờ kế); report (doanh thu, COGS, gross profit, tiền nhập, đầu tư, ví, thời gian offline); recovery (điều kiện, cooldown, xác nhận bỏ sữa). P1 thêm account, hub, read-only visit. Không Gem UI giao dịch, chat, branch.
Flow đầu: starter → mở kho → nhập nguyên liệu → thấy NPC → xem báo cáo → mua ghế/đồ → build preview → commit. Return: settle → báo cáo → stockout → nhập hàng. Recovery: kho đầy sữa → cảnh báo → xác nhận bỏ đúng lượng → nhận 5 cà phê. Loading, empty, error, stale version, offline network, pending settlement, insufficient funds, locked, path blocked đều cần state. Không dùng màu đơn độc; touch target đề xuất 44px; desktop 1280×720, mobile 390×844. 
Wireframe low-fi đề xuất: desktop HUD trên, scene giữa, toolbar dưới, panel phải khi mở; mobile HUD trên, scene giữa, toolbar dưới, bottom sheet cho quản lý. Không quyết định visual style, không tạo Figma file trong nhiệm vụ này. Acceptance: user flow đủ state, traceability catalog/spec, review Owner trước high-fi.

## v0.6 — TASK-004A (current)
UX Foundation delivered in docs/ux: IA, journey, flows, 13 views (10 P0, 3 P1), state matrix, responsive static HTML wireframes and Owner review checklist. TASK-004A In Review; TASK-004B Visual Design blocked pending Owner approval. D-001–018/E01–08 unchanged; no new gameplay, no Figma, no game code, no GitHub sync or independent agent. UX proposals only: five tools, panels/sheets, optional contextual tutorial. Hourly settlement vs first-session timing remains playtest issue. Historical status superseded.


## v0.8 — Design System integration
Áp dụng docs/design-system/DEVELOPER_HANDOFF.md, token JSON/CSS và docs/art/ART_ASSET_GUIDELINES.md sau review DS01–DS07. Không thay luật hoặc flow; UX Foundation U01–08 đã duyệt. TASK-004D còn chờ review.
