# Design System v0.8 — Vietnamese Street Life
Trạng thái: **In Review** — TASK-004C, ngày 16/12/2026. Chủ dự án đã chọn Vietnamese Street Life, NPC Cartoon Character và duyệt chất lượng phong cách concept. Những token, font, tỷ lệ NPC, motion và cách tổ chức component dưới đây là đề xuất để review, không phải luật chơi mới.

## 1. Nguồn và hệ thống phân cấp
- Nguồn hình ảnh: [Visual Master Reference](../../references/VISUAL_MASTER_REFERENCE.png), ảnh “Cà Phê Nhỏ: Công Viên Hòa Bình.png” được Owner duyệt phong cách. Hình ảnh không phải spec chức năng, kích thước grid trong ảnh không phải dữ liệu tile.
- Nguồn chức năng: ../DECISIONS.md (D-001–018; E01–08; U01–08); ../ECONOMY_SPECIFICATION.md; ../BUILDING_SYSTEM.md; ../ITEM_CATALOG.md; ../MVP_SCOPE.md; ../ux/USER_FLOWS.md và ../ux/UI_STATE_MATRIX.md.
- Khi xung đột: ưu tiên quyết định Owner và spec gameplay; concept chỉ quyết định cảm xúc/đồ họa. Không đưa Gem, năng lượng, quà ngày, nhiệm vụ sự kiện, nạp tiền, thanh “Kinh doanh” riêng, level XP, notification center hoặc cộng đồng P0 vào UI chỉ vì xuất hiện trong concept.
- Nguồn giá trị thiết kế duy nhất: ../../design/design-tokens.json; CSS là bản ánh xạ. Không dùng màu/chữ/kích thước rời rạc trong từng màn hình.

## 2. Bản sắc
Business Simulation Tycoon (phân loại), Cozy Business Tycoon (định vị đề xuất), tên thương mại chưa chốt. Tương phản có chủ đích: thế giới miniature Việt Nam giàu chất liệu; UI cream/green tối giản, giúp người chơi tập trung vào xe cà phê và NPC. Ưu tiên vùng chơi, tránh dashboard dày đặc. Những tín hiệu chức năng dùng icon + chữ, không dùng màu đơn độc.

## 3. Color System
| Token | Hex | Vai trò |
|---|---|---|
| canvas | #F5E8CF | nền kem, không phủ hết cảnh game |
| surface | #FFFDF7 | HUD, panel, sheet |
| ink | #343C35 | chữ chính |
| muted | #5B675D | chữ phụ |
| primary | #386B52 | CTA mới, selected |
| primaryHover/Pressed | #2D5843 / #224636 | hover & nhấn |
| terracotta | #C45D3C | điểm nhấn minh họa, mái ngói; không phải màu lỗi |
| coin / onCoin | #E4B95B / #343C35 | Coin vàng, chữ tối |
| naturalGreen | #8B9C79 | thực vật, không làm chữ nhỏ |
| border / controlBorder | #C8C2B3 / #887C68 | đường phân cách / biên control |
| success | #276749 | thành công + icon |
| warning | #925400 | cảnh báo kho + icon |
| error | #B42318 | lỗi, vị trí sai + icon |
| info/focus | #2563A6 | pending, vị trí hợp lệ, focus |
| disabledBg / disabledInk | #E6E3D9 / #5B6058 | unavailable + lý do |
Mỗi trạng thái sử dụng nền tint tương ứng theo JSON. Không dùng Coin vàng/terracotta làm chữ nhỏ trên nền sáng. Cần test trên ảnh nền thật; HUD nền đục là default. Contrast chữ thường mục tiêu 4.5:1, thành phần tương tác/outline mục tiêu 3:1 (đối với cặp màu dùng thực tế). Kết quả kiểm tra cặp token xem DESIGN_QA.md.

## 4. Typography (đề xuất)
Be Vietnam Pro 400/600/700, fallback system-ui, sans-serif. Font chính chưa được Owner chọn riêng; kiểm tra tiếng Việt, license và file font tại TASK-004D/005. Không dùng font bitmap cho text UI. Coin, số lượng, báo cáo dùng tabular-nums và định dạng vi-VN; không hiển thị 15K hoặc đ trên vật phẩm game.
| Style | Size/Line-height px | Weight | Dùng cho |
|---|---|---:|---|
| Display | 32/40 | 700 | màn giới thiệu nếu cần |
| H1 | 24/32 | 700 | tiêu đề panel/sheet |
| H2 | 20/28 | 600 | section |
| Body | 16/24 | 400 | main text |
| BodySmall | 14/20 | 400 | bảng, thông tin item |
| Label | 14/20 | 600 | action, input |
| Caption | 12/18 | 400 | đơn vị, ghi chú không thiết yếu |
| Currency | 24/32 | 700 | số dư |
Không co chữ để nhét; wrap tên dài, giữ số và đơn vị đọc được. Không dùng caption cho trạng thái lỗi quan trọng.

## 5. Spacing, shape, elevation, icons
Spacing 4/8/12/16/20/24/32/40/48. Panel padding 16; card gap 12–16. Radius 6/10/14/20/pill. Biên 1px; focus 2px + offset 2px; đặt đồ 2px. Shadow panel nhẹ, floating cho sheet/dialog; không glow hoặc hiệu ứng chưa yêu cầu. Icon 16/24/32, style bo góc rõ, đồng bộ stroke/fill; chọn icon pack có license ở triển khai, không sao chép asset game khác. Button/target tối thiểu 44x44 CSS px. Nhóm năm action giữ thứ tự U01. Dùng label tiếng Việt; “Mua sắm” là S02 Item Shop.

## 6. Thành phần và tài liệu
[Component Library](COMPONENT_LIBRARY.md), [Responsive Rules](RESPONSIVE_RULES.md), [Interaction States](INTERACTION_STATES.md), [Motion Guidelines](MOTION_GUIDELINES.md), [Developer Handoff](DEVELOPER_HANDOFF.md), [Art Asset Guidelines](../art/ART_ASSET_GUIDELINES.md). Preview HTML nằm trong design/. Đây là bộ foundation cho high-fidelity, không phải UI/game hoàn chỉnh.


## Delta v0.9 (ưu tiên hơn ghi chú lịch sử nếu mâu thuẫn)
Owner yêu cầu UI element đồng bộ concept và Simple NPC Animation. Review HF01–HF06 cùng chi tiết DS chưa duyệt. Tham chiếu docs/high-fidelity/GAME_UI_KIT.md, docs/art/NPC_ANIMATION_CATALOG.md và docs/art/ANIMATION_HANDOFF.md. Giữ nguyên token base, component contract và luật chơi. Không production asset hay animation phức tạp trong MVP. TASK-004D.1 đã mở để review; D.2 chờ duyệt.
