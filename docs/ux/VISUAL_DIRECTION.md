# Visual Direction — v0.9

16/12/2026 | Trạng thái hiện hành v0.9, ưu tiên hơn lịch sử.
- TASK-004D.1 — Game UI Kit: Owner cho phép tiếp tục với hai yêu cầu: đồng bộ tất cả button, icon, wrapper, card với concept; animation NPC đơn giản, không phức tạp trong MVP. Đã chuẩn bị hướng hình ảnh UI kit và Simple NPC Animation spec, chờ review HF01–HF06. Không ghi DS01–DS07 đã duyệt từng mục vì chưa có xác nhận riêng.
- TASK-004D.2 — Main Gameplay chờ review UI Kit. D.3 màn chức năng, D.4 responsive/handoff chưa bắt đầu. Chưa asset production (sprites/rig/clip), chưa Figma, chưa game code hoặc repository sync; chưa kiểm thử game.
- D-001–018, E01–08, U01–08 giữ nguyên. V01/V03/V07 đã duyệt về art direction. Không thay đổi luật chơi, economy, catalog hoặc scope. Animation chỉ trình bày sale confirmed, offline vẫn settle độc lập.


---

## Lịch sử (ưu tiên trạng thái v0.9 bên trên)

# Visual Direction — v0.8

16/12/2026 | Trạng thái hiện hành, ưu tiên hơn các mục lịch sử bên dưới.

- TASK-004A: Done ở mức thiết kế (U01–U08 đã duyệt).
- TASK-004B: Done ở mức chọn art direction; Owner chọn Vietnamese Street Life và NPC Cartoon Character, duyệt concept Stylized 3D Cartoon. Concept là tham chiếu thẩm mỹ, không duyệt các tính năng/HUD ngoài MVP.
- TASK-004C: bộ Design System v0.8 đã giao, In Review (DS01–DS07). Palette, font, spacing, motion, quy cách asset là đề xuất chờ duyệt. Xem docs/design-system/REVIEW_CHECKLIST.md.
- TASK-004D High-fidelity screens: blocked đến khi Human Owner duyệt Design System. Chưa code game, chưa làm Figma, chưa tạo asset production, chưa kết nối repository/agent độc lập. Không mở thêm scope.
- D-001–018, E01–08 và U01–08 giữ nguyên. Economy là thông số thử nghiệm; game rule, catalog, scope và UX Foundation vẫn là nguồn chuẩn. Playtest/release QA và server chưa hoàn thành.

Hướng art duy nhất dùng cho v0.8: Việt Nam đời thường, công viên, vật liệu tự nhiên, NPC cartoon 3D cách điệu, isometric 2.5D. Ba phương án trước chỉ là lịch sử. Nguồn visual master: references/VISUAL_MASTER_REFERENCE.png; token và hướng dẫn mới trong docs/design-system và docs/art.

---

## Lịch sử giữ nguyên (không dùng trạng thái cũ nếu mâu thuẫn)

# TASK-004B — Visual Direction v0.1 (proposed)
## Options
| Token | A Cozy Park | B Modern Miniature | C Playful Toy |
|---|---|---|---|
| Background | #F7F3E8 | #F1F5F9 | #FFF5E7 |
| Surface | #FFFFFF | #FFFFFF | #FFFFFF |
| Text | #29382E | #243447 | #3D304A |
| Primary | #37634A | #245C80 | #68449A |
| Accent | #D6A34B | #E8A34B | #F2A65A |
| Grass | #A8C78C | #A5C7B2 | #B8D98B |
| Wood | #A97850 | #B39A82 | #C58D65 |
| Heading | Be Vietnam Pro 700 | Inter 700 | Nunito 800 |
| Body | Be Vietnam Pro 400/500 | Inter 400/500 | Nunito 400/600 |
A: warm matte illustrated 2.5D, soft corners, natural materials, park atmosphere, medium asset effort. B: clean geometric miniature, restrained detail, easiest modular production, risk of dashboard feel. C: chunky toy shapes, saturated accents, expressive NPC, risk of childishness and inconsistent AI assets. All use same cart, two seats, grid, NPC and HUD. Recommend A with B's modular discipline. No style approved yet.
## Shared visual constraints
Fixed isometric camera, 2:1 tile projection candidate (128x64 source pixels), 8x8 plot, 90-degree rotations, no camera rotation. Transparent sprite exports, consistent ground anchor and footprint metadata, depth sort by ground contact, no baked text, consistent upper-left light and short shadow. Test tall object occlusion and path readability. Sprite resolution is a candidate, not engine decision. NPC stylized adult-like proportions, varied silhouettes and clothing, walk/idle/order/sit/leave states; visual animation never creates sales. No new gameplay. Start with existing catalog only; reuse materials, palettes and silhouettes. AI asset generation requires consistency and rights review; no external assets approved.
## UI system candidates
HUD coin + business status, five tools, side panel desktop / bottom sheet mobile. Buttons primary/secondary/disabled/pending; catalog cards with cost/footprint/lock; inventory steppers and capacity; pricing current/pending; report cards; confirmation/error/recovery. 8px spacing base, 44x44 CSS px touch target minimum, body 14–16px, headings 20–24px, numeric tabular figures. Use semantic success #276749, warning #925400, error #B42318, placement valid #2563A6 plus outlines/icons/text, invalid #B42318 plus cross. Accent not small text on white. Verify WCAG AA contrast, Vietnamese glyphs, keyboard focus, reduced motion, mobile safe areas before final design. No Gem purchase UI in MVP. No effects beyond design proposals.
## Review gate
V01 select A/B/C; V02 typography (matched to style or custom); V03 NPC/art proportions and modular asset rules; V04 UI density and semantic feedback. Owner approval before design system and high fidelity. Test one starter scene at mobile and desktop size before asset production. No actual Figma or production art created.
