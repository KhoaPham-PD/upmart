# Trạng thái hiện hành — v0.16 / TASK-005B.3
16/12/2026 | Owner xác nhận “ok rồi tiếp tục đi” sau review kích thước ghế. **Điều chỉnh tỷ lệ ghế đã duyệt:** ghế đỏ x1.20, ghế công viên x1.45. Footprint/vị trí/asset PNG/luật chơi không đổi; manifest active `assets/technical_v015/manifest.v0.15.1.json`; bản cảnh `design/TECHNICAL_ASSET_REVIEW_v0.15.1.html`. QA tích hợp 20/20 DOM/canvas mock. Không suy diễn phê duyệt AC/TC tổng thể.
 
| Hạng mục | Trạng thái |
|---|---|
| TASK-005B / 005B.2 | In Review; riêng đèn LED và tỷ lệ ghế đã duyệt visual |
| TASK-005B.3 | In Review — camera/direction spike 42/42 checks pass (17 camera/atlas, 17 mock DOM/canvas, 8 Godot headless resources) |
| TASK-005C | Blocked — production gate chưa đạt |
| TASK-006 | Đề xuất tiếp architecture/vertical slice spike, chưa chọn engine/backend |

- Cùng một camera orthographic 45°/30°, diamond 2:1; Blender source + 25 PNG (4 cart, 4 idle, 16 walk, 1 cup) + atlas 2048², alpha trim và anchor. **3D proxy kỹ thuật cách ly**, không thay asset duyệt hoặc thêm animation phức tạp. 
- Review HTML offline `design/CAMERA_DIRECTION_REVIEW_v0.16.html`, ảnh PNG và GIF cùng thư mục. Contract/gate `docs/art/calibration/CAMERA_DIRECTION_CONSISTENCY_v0.16.md`; tỷ lệ ghế `docs/art/calibration/FURNITURE_SCALE_APPROVAL_v0.15.1.md`. QA/scripts `qa/camera_v016/` và `qa/technical_v0151/`.
- Còn thiếu master production đúng art đã duyệt, foot-lock/seat/hand contact, occlusion/tile repeat, browser/device thực, performance/accessibility và license. Godot headless chỉ resource spike, chưa phải chọn engine. CD01–CD04 chờ review, không mở bulk. 
- Giữ nguyên D-001–D-018, E01–E08, U01–U08, V10, tất cả quyết định đã phê duyệt, GDD, economy, item catalog/building, UI Cash và Gold hậu MVP. Không mở rộng MVP.

---
## Lịch sử (trạng thái mới nhất ở trên)

> **v0.15 / TASK-005B.2:** Pack ảnh/điểm neo và prototype thử tại docs/art/calibration/TECHNICAL_ASSET_CALIBRATION_v0.15.md. 61/61 kiểm tra dữ liệu/logic/mock/headless pass, chưa production-ready; giữ nguyên nguồn, chưa camera 4 hướng/ly rời/device QA/license. TC01–04 chờ review, 005C blocked.

# Bản cập nhật v0.14.1 — đèn đường
- Owner đã duyệt riêng mẫu đèn LED kiểu Việt Nam. Manifest và HTML/PDF hiện hành mang hậu tố v0.14.1; bản v0.14 dưới đây là lịch sử.
- Vị trí, chiều cao hiển thị, slot cảnh quan cũ giữ nguyên. Shadow nhỏ theo đế. Pivot ước lượng theo dải alpha dưới 8%: [320, 1692]px; phải kiểm ground contact và camera ở 005B.2.
- 12 PNG nguồn, 29 vùng đang hiển thị; một vùng đèn cũ được thay, không thêm SKU. Không chỉnh sửa ảnh nguồn khác. QA Node VM 24/24 (3 kiểm tra bổ sung); PDF đã render, trình duyệt thực/engine chưa chạy.
- Tái tạo từ thư mục studio: `python qa/integrate_approved_lamp_v0141.py`, `python qa/build_calibration_pdf_v0141.py`, `node qa/check_calibration_logic_v0141.js`. Xem REVIEW_005B.md để biết trạng thái duyệt.

---

# TASK-005B — Asset Calibration & Animation Prototype v0.14
Ngày 16/12/2026 | Art/UX + kiểm tra kỹ thuật prototype | In Review, chưa đạt production gate.

Owner đã duyệt AT01–AT06 ở mức hình ảnh (tin “Duyệt nhé”). Không diễn giải như phê duyệt runtime, rig, license, engine hoặc đổi luật chơi.

## Deliverables và cách chạy
- design/ASSET_CALIBRATION_REVIEW_v0.14.html: tải xuống, mở trực tiếp bằng Chrome/Safari/Edge; không cần server, không mạng, ảnh PNG nhúng. Nhấn **Chạy thử** → Tạm dừng/Đặt lại; chọn từng clip, bật/tắt lưới, giảm chuyển động, tình huống giao dịch mẫu xác nhận.
- PDF cùng tên: 4 trang review tĩnh (nguồn sprite/tư thế, 4 góc, icon/cảnh quan, bố cục).
- assets/calibration/: 6 PNG source sheet nguyên gốc, manifest.v0.14.json, SOURCE_PROMPTS.json. 29 vùng nguồn (4+4+4+4+4+9), không phải 29 clip. Giữ 5 PNG gốc v0.13, không ghi đè.
- qa/calibrate_assets.py đo RGBA, alpha bbox, SHA256, vùng cắt tham chiếu và điểm neo **ước lượng**; build_calibration_review.py dựng HTML offline; build_calibration_pdf.py dựng PDF; check_calibration_logic.js và JSON kết quả; check_calibration_review.py là browser test tùy môi trường.

## Projection và placement
2:1 dimetric, tile hiển thị giả lập 128×64, tâm ô x/y: sx=originX+(x-y)×64; sy=originY+(x+y)×32. Đây là giá trị thử, không phải đo camera của ảnh hoặc chốt engine. Grid 8×8, entry (0,0), hướng +x DR, +y DL, -x UL, -y UR. Plot trong demo: cart (2,3),(3,3); stool (2,5),(4,5); điểm service (1,3). Nền lặp từ ảnh gốc theo vùng bbox, clip diamond 2:1, fill base khi có alpha gap. BBox nguồn gần 1.99739:1, sai lệch tỷ lệ 0.13%; seam, sampling ở DPR thấp và texture lặp chưa nghiệm thu. PDF dùng lưới sơ đồ, không phải ảnh chụp HTML.
- Cart 2×1, stool 1×1 từ catalog; anchor bottom-center bbox alpha≥128, độ cao thử cart 225px, stool 60px, NPC đứng 160px; scale seated 0.76 vì sheet AI tự cân đầy ô. Sort x+y gần đúng (cart depth 6.05; NPC sau ghế khi ngồi); bóng/outline chỉ render. Không dùng bbox làm collision, không xác nhận chân ghế hay pivot; mô phỏng tọa độ trong demo, không gameplay pathfinding.
- 4 hướng cart: ảnh mặt bên/sau gần trực diện hơn góc mẫu A nên chưa cùng projection; không xoay raster 2D hoặc commit rotation metadata. NPC 4 hướng idle có túi/áo/tóc tương tự nhưng góc camera chưa chuẩn; mirror 1 hướng walk chỉ để mô phỏng, không phải art 4 hướng.

## Motion trial
| State | Hiện có | Production còn thiếu |
|---|---|---|
| Idle | 1 dáng tĩnh, 4 hướng idle mẫu | loop nhẹ nếu cần, camera/pivot |
| Walk | 4 frame thử 1 hướng, 6 FPS preview; mirror DR/DL, dùng pose idle khi đi UL/UR | gait và 4 hướng nhất quán, chân không trượt |
| Receive | pose đưa tay trống, cười; only after confirmed demo flag | transition hand/cup anchor, barista visual reusable |
| Carry | pose đứng có ly baked dịch chuyển; không phải gait carry | cup prop riêng gắn tay, walk carry |
| Sit/drink | 1 dáng uống ly baked, scale/offset thử trên ghế | seat contact, chuyển đứng/ngồi, prop |
| Exit/reduced | chuỗi mẫu quay về entry; giảm motion giữ key pose/no frame cycle; tab hidden pause | engine lifecycle, reduced motion trên thiết bị, không replay offline |

Thời lượng 14.8 giây chỉ là timeline preview, không là thời gian phục vụ/công suất. Toggle confirmed là tình huống mô phỏng; no confirmed thì không dùng pose có ly và đi ra, không ghi nhận tiền, kho, mua bán, sale event, backend, không có network. Không gameplay; không tính động tác vào nguồn thu. Các animation AN01–07 chưa production pass. Không thêm lip sync/IK/rig facial phức tạp.

## QA kết quả
- 11 PNG (5 pilot + 6 mới) giải mã RGBA, có alpha 0; đầy đủ 29 vùng nguồn. BBox walk height 405–419px (~3.4% range/median), idle directions 416–418px (~0.48%), action 397–411px (~3.43%), cart 407–428px (~5.02%). Chỉ đo vùng alpha; chiều cao không xác nhận phóng chiếu/chuyển động thực. Một số fringe alpha thấp ở tóc, bánh xe và icon; cần kiểm nền sáng/tối.
- Ban đầu 4 vùng icon chạm ranh ô chia ba đều. Dùng các lane alpha rỗng tại x=441/812 và y=408/798 để điều chỉnh vùng trong metadata; không chỉnh sửa PNG. Tất cả 29 vùng alpha≥128 cách ranh tối thiểu 7px (cart sheet min 7); không bảo đảm alpha<128 không tràn.
- Test Node VM mock DOM/canvas: 21/21 pass (init, 29 vùng, CSS size request, draw params, state transitions, no cup before confirmed, play/pause/reset, giảm motion, path demo trong biên và không qua cart/ghế thứ hai). Không test rendering/browser thực, không test layout mobile, không đo device FPS/memory. Playwright đã thử nhưng Chromium binary thiếu, browser QA Not Run. Cần chạy lại script browser trong môi trường đủ Chromium; HTML độc lập hướng dẫn Owner mở thủ công.
- PDF 4 trang render Poppler, ảnh nhúng. Cash preview 24/32/48/64px trong HTML, chưa đo contrast, icon selected/disabled.
- Environment AP02: tree, planter, lamp, bench outside plot; chưa art full park. AP08/09: 5 action + 2 nguyên liệu + 2 icon sản phẩm; not separate world cup prop. Không thêm catalog SKU. AP11: motion source prototype. AP01/03/07/10 giữ nguồn đã duyệt và calibration ở mức demo.
- Bản prototype JS dùng nguồn chưa tối ưu và base64; không phải atlas/budget sản xuất. License/commercial rights pending. Không chọn stack; QD02/03/07 còn mở.

## Gate và bước tiếp
Owner review AC01–AC06 trong REVIEW_005B.md. Sau review ưu tiên TASK-005B.2 technical spike phối hợp TASK-006/QD02/03: xác nhận renderer/camera, test device, chọn 3D rig→bake hoặc hướng sprite nhất quán, camera & rotation lại, seam, anchor, seat, cup prop, icon states, atlas/budget, provenance/license. Chỉ mở bulk 005C khi gate technical đạt; không tiếp tục hàng loạt chỉ vì visual duyệt.
