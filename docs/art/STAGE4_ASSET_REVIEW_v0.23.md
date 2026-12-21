# Stage 4 — Art & Animation completion review · v0.23
17/12/2026 | Agent 04 Art & Content, Agent 03 UX/UI, Agent 01 Director (các vai trò trong phiên, không có agent độc lập).
Owner yêu cầu hoàn thiện Giai đoạn 4 trước, sau đó Frontend → Backend/DB/Auth/Hosting → QA & Security. D-001–018, E01–08, U01–08, V10 và ART_LOCK giữ nguyên. Không thay NPC, walk v0.18.3, art starter, đèn LED, tỷ lệ ghế, UI, core/giá/luật.
## Deliverables
- `design/STAGE4_ASSET_REVIEW_v0.23.html`: gallery tự chứa ảnh, không cần internet; 23 thẻ bao phủ 14 SKU build, NPC gốc, 3 góc xe thử cũ, 4 icon nguyên liệu/sản phẩm và Cash.
- `assets/stage4_v023/source/catalog_sheet.png`: nguồn ảnh AI mới, 9 vật thể, alpha; 9 PNG crop riêng trong sprites/. Không chỉnh nguồn, không đổi asset đang chạy.
- `assets/stage4_v023/manifest.review.json`: map SKU, footprint, trạng thái, provenance, crop, checksum; technical pivot/scale để null/chờ kiểm chứng, không giả định camera nguồn.
- `qa/stage4_v023/build_review.py`: tái xuất gallery/sprites; dùng Pillow; các sprite reuse chỉ là trích đúng pixel atlas đã có.
## Phạm vi và gate
| Nhóm | Đã có / bổ sung | Trạng thái và hướng xử lý |
|---|---|---|
| AP01/02 | ground, park environment, LED street lamp VN | baseline hiện tại giữ nguyên; seam/camera toàn cảnh ở frontend integration |
| AP03 | cart A, stool 120%; góc B/C/D ở atlas candidate cũ | starter đã duyệt visual, góc xe còn chờ kiểm độ đồng nhất; không tự dùng góc khác |
| AP04 | machine 1x1, storage 2x1, kiosk 2x2, shop 3x3 | 4 mẫu mới chờ Owner review; chưa có 4 góc chuẩn |
| AP05 | table 1x1, bench 2x1 | bàn inox mới; bench đề xuất dùng lại mẫu công viên đã có (bench công viên giữ x1.45, bench plot chưa xác nhận scale) |
| AP06 | plant/lamp/sign/floor/fence/canopy | 4 mẫu mới (sign/floor/fence/canopy), plant/lamp reuse đề xuất; sign/fence/canopy direction & occlusion, floor seam cần integration |
| AP07/08 | paper Cash, HUD icons | baseline visual giữ nguyên; Gold ngoài MVP |
| AP09 | coffee, milk, 2 menu icon | dùng icon hiện có; cup baked vào approved poses; standalone cup chưa xác nhận, không mở tính năng mới |
| AP10/11 | original stylized cartoon, idle/walk 4 hướng, receive/carry/seated poses | giữ walk đã duyệt v0.18.3 (swing + knee), không tạo NPC mới; hand/cup/seat contact và continuity còn cần xem qua frontend; không thêm animation phức tạp |
| AP12 | Cream/green tactile UI surfaces, UI kit Cash | dùng CSS/tokens hiện có, React chuyển dần, giữ visual |
| AP13 | full build SKU thumbnails nguồn | gallery có 14/14 thiết kế đại diện; thumbnail kích thước HUD và art atlas sau approval |
| AP14 | Shared Hub / visit | P1, không sản xuất thêm trong P0 |
## Review cần người chủ
A01: 4 công trình nâng cấp; A02: bàn inox, biển hiệu, vách, sàn, mái che; A03: dùng lại hình bồn cây, đèn LED, ghế dài công viên làm SKU plot; A04: 3 góc xe nguồn cũ có phù hợp nhận diện, hoặc giữ placeholder đến khi sản xuất lại đúng identity. NPC, xe A, ghế đỏ, đèn công viên và walk đã duyệt không cần duyệt lại.
Mẫu mới chỉ visual, không promote tự động. Cụ thể shop có roof/hiên/cây gắn liền chỉ thể hiện hình ảnh, không thêm SKU hay hành vi; placement vẫn do footprint thật quyết định. Sàn ảnh hiện là diamond nhưng seam chưa test; mái che cần tách layer hoặc xử lý draw order. Nguồn generated sheet + provenance lưu đầy đủ; quyền sử dụng thương mại và asset gốc chưa được xác minh độc lập. Sau review: Agent 04 hiệu chỉnh mẫu bị từ chối, chỉ export các mẫu được duyệt; normalize anchor/scale/camera/direction và kỹ thuật PNG, đóng checklist 005C visual production; bàn giao FE. QA & Security tổng thể thực hiện sau toàn bộ Stage 5 nền tảng, không bỏ các kiểm tra file tối thiểu trong lúc sản xuất. Không tuyên bố hoàn thiện Giai đoạn 4 hay phát hành chính thức khi còn các gate này.
