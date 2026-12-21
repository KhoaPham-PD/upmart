# ART LOCK — v0.18.1
**Chỉ thị Owner:** trả lại ảnh nhân vật cũ; không tự ý thay đổi thiết kế, UI và hình ảnh đã duyệt. Lock không đồng nghĩa với production acceptance. ART_LOCK.json chứa SHA-256 để xác thực baseline trong snapshot; chỉ cập nhật khi có change review rõ ràng.

| Hạng mục | Nguồn chuẩn | Phạm vi lock |
|---|---|---|
| Art direction | references/VISUAL_MASTER_REFERENCE.png; docs/ux/VISUAL_DIRECTION.md | Vietnamese Street Life + Stylized 3D Cartoon Character, fixed isometric 2.5D |
| NPC original | assets/pilot/npc_idle_viewA_pilot_v001.png; assets/calibration/{npc_directions_source_v001,walk_source_v001,actions_source_v001}.png; assets/technical_v015/atlas_world.png + manifest.v0.15.1.json | Giữ mặt, tóc, trang phục, proportions, màu, silhouette; runtime sprites world.npc.* giống v0.17 |
| Cart/ghế/nền pilot | assets/pilot/; assets/technical_v015/atlas_world.png | Cart view A, 2×1; ghế nhựa đỏ 1×1, stock art; không thay vật thể |
| Ghế đã điều chỉnh | manifest.v0.15.1.json; docs/art/calibration/FURNITURE_SCALE_APPROVAL_v0.15.1.md | Ghế đỏ x1.20, ghế công viên x1.45 chỉ display, không footprint/position |
| Đèn Việt Nam | assets/calibration/lamp_vietnamese_led_candidate_v002.png; docs/art/calibration/LAMP_REVISION_REVIEW_v0.14.1.md | Cột thép xám một cần cong, LED dẹt, đế bê tông; không đèn lồng châu Âu |
| Cash UI Kit | references/GAME_UI_KIT_CASH_CONCEPT.png, design/game-ui-kit.visual-tokens.json | Tiền giấy hư cấu; Gold hậu MVP; style UI đồng bộ button/icon/card/wrapper |
| Main gameplay desktop/mobile | references/MAIN_GAMEPLAY_DESKTOP_CONCEPT.png; MAIN_GAMEPLAY_MOBILE_CONCEPT.png | Visual/flow đã duyệt; giữ HUD, side/bottom panel, bố cục và concept |
| Functional screens | references/FUNCTION_*_CONCEPT.png | D.3 visual/flow duyệt; không tự redesign |
| Park/HUD đang dùng (candidate) | assets/motion_v018/park_floor_candidate.jpg + park_decor.json; prototype/v0181/index.template.html + ui.js | Giữ nguyên hiện trạng khi sửa NPC; chưa M03 approved final. Không coi candidate lock bảo trì là visual production approval |
| Active playable | design/CA_PHE_NHO_PLAYABLE_v0.18.1.html; prototype/v0181/index.html | Snapshot baseline để đối chiếu diff; các thay đổi chỉ theo task |
## Animation
Simple walking, nhận sản phẩm, carry, ngồi, biểu cảm cơ bản; không phức tạp trong MVP. Existing DR 4 frames, idle directions; carry/action quay hạn chế. Không bịa đủ 4 hướng đã xong. V0.16/v0.18 rig, atlas_motion.png và GIF proxy chỉ lịch sử; không đưa vào active render. Art bổ sung phải giữ mẫu gốc, có review trước khi dùng. Khi so sánh: preview NPC gốc và motion cùng camera/scale, kiểm tra foot lock, hold, ghế/ly, occlusion.
## Xin đổi thiết kế khi có lý do
1. Nêu vấn đề và giải pháp giữ nguyên art. Nếu cần tạo animation frames/rig mới, trình bày phương án và bản đối chiếu với mẫu đã duyệt, không thay live art trước xác nhận.
2. Owner xác nhận rõ asset/phạm vi được đổi. Ghi decision và provenance, version mới; giữ original rollback.
3. Test trên bản candidate, kiểm tra visuals, vị trí/geometry, functional regression. Chỉ sau duyệt ghi lock mới và dùng active. Không đổi giá/logic/chức năng vì thay art.
