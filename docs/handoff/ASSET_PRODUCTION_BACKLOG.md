# Cập nhật 17/12/2026 — v0.24 / TASK-007F.1 Frontend Foundation
Owner xác nhận duyệt Giai đoạn 4 và yêu cầu bắt đầu Stage 5 Frontend, đảm bảo tránh viết lại khi có BE. Đóng review visual art v0.23; ART_VISUAL_APPROVAL_v0.24.json lưu source/hash, technical export/scale/rotation/layer/contact/rights còn pending trong FE integration. Baseline art/motion v0.18.3 và v0.20 standalone exact bytes, ART_LOCK 37 cũ nguyên, D/E/U/V và luật/phạm vi nguyên. Agent 05 FE đang thực hiện TASK-007F.1: frontend/ React+TS+Vite source, 5 P0 panels, Canvas lifecycle extract, 14 catalog thumbnails visual approved, original core+motion exact, typed GameGateway + LocalGateway + confirmed-only session store + online durable pending journal seam (no online adapter). 16/16 module checks pass; npm build blocked tsc missing, dependencies/lock/browser chưa có, chưa demo React chạy được, world art còn placeholder. Next dependencies/build + calibrated art integration + review FE. Backend/DB/Auth/Server/hosting không triển khai, không phát sinh phí; QA & Security tổng thể cuối; P1/Gold/payment chưa mở. Xem docs/technical/FRONTEND_FOUNDATION_v0.24.md và tasks/TASK-007F1-FRONTEND-FOUNDATION-v0.24.md. Các trạng thái bên dưới là lịch sử.

---

# Cập nhật 17/12/2026 — v0.23 / Stage 4 review, Stage 5 Frontend-first
Owner yêu cầu hoàn thiện Giai đoạn 4 trước; Giai đoạn 5 ưu tiên FE demo GitHub/Vercel, tiếp theo BE/DB/Auth/Hosting đề xuất tiết kiệm đủ dùng, **QA & Security tổng thể sau khi các phần trên hoàn thành**. Stage 4: 9 mẫu art mới tách sprite + 3 đề xuất reuse asset công viên, gallery 14/14 SKU build, 23 thẻ; A01–A04 chờ review Owner, pivot/scale/direction/occlusion/rights chưa đóng. Giữ nguyên NPC gốc và walk v0.18.3, baseline v0.18.3, candidate v0.20 exact bytes, art locks, mọi quyết định D/E/U/V và luật. Không tự promote nguồn mới. Demo static preview byte-identical v0.20 tại demo/stage5_preview/index.html (chưa React, chưa deploy). Stage 5 đề xuất React/TS/Vite + Canvas/core giữ lại, sau FE mới hạ tầng: Node/Render + Supabase Postgres/Auth, $0 sandbox, $7 controlled staging, $32 base pilot nếu solo Hobby eligible; +$25 nếu Render Pro workspace cần; chưa duyệt/chọn/mua. Không mở P1, Gold, payment. Agent 04/03 đang phụ trách art; Agent 05 kế tiếp; 06 BE; 07 QA cuối. Xem docs/art/STAGE4_ASSET_REVIEW_v0.23.md, docs/technical/STAGE5_FRONTEND_FIRST_v0.23.md, tasks/TASK-005C-STAGE4-COMPLETION-v0.23.md, tasks/TASK-007F-FRONTEND-FIRST-BRIEF-v0.23.md. Mọi status phía dưới là lịch sử.

---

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

> Cập nhật v0.14.1 (16/12/2026): riêng mẫu đèn LED Việt Nam được Owner duyệt visual, đã thay slot cảnh quan ở prototype. Kiểm camera, pivot, ground contact, scale giữ ở 005B.2. Không thêm asset sản xuất, SKU hay gameplay.

# Cập nhật TASK-005B v0.14
AP01/03/07/10: visual pilot đã duyệt, bản thử calibration. AP02/08/09/11: nguồn prototype (4 park props, 9 icon, 4 frame walk 1 hướng + pose/turnaround); không runtime-ready. AP04/05/06/12/13/14 còn chưa production. Xem docs/art/calibration/ASSET_CALIBRATION_SPEC.md. AC01–06 In Review; gate kỹ thuật mở, bulk blocked.

---
# Cập nhật v0.13 — trạng thái pilot
AP01 nền, AP03 xe/ghế, AP07 Cash, AP10 NPC: **Pilot source produced; AT review pending**, không phải asset runtime. AP02/04/05/06/08/09/11/12/13/14 còn chưa sản xuất. Tất cả yêu cầu technical QA và quy cách ở dưới giữ nguyên; trạng thái “Not produced” lịch sử được thay thế cho bốn nhóm mẫu trên, không thay thế yêu cầu đầy đủ của nhóm.
 
---
# Asset Production Backlog — v0.12 / chuyển TASK-005
Danh sách sản xuất đề xuất, dựa trên ART_ASSET_GUIDELINES.md, ITEM_CATALOG.md, NPC_ANIMATION_CATALOG.md, ANIMATION_HANDOFF.md và UI Kit Cash. Không biến concept thành sprite, không khai asset đã có. Mọi mục dưới đây **Not produced**. Pilot/scale/camera/rig/export/license cần QA trước sản xuất hàng loạt.

| ID | Nhóm | Asset / yêu cầu | Phase | Kiểm tra |
|---|---|---|---|---|
| AP01 | Ground | Tile 2:1, nền plot 8×8 và entry; tile source 128×64 thử | Pilot P0 | seam, scale, foot anchor, cell logic |
| AP02 | Environment | công viên, đường lát, cây/bồn hoa, đèn/ghế công cộng, hồ sen tham chiếu | Pilot P0 | ngoài plot, no SKU/interaction, không che entry |
| AP03 | Starter | Cart 2×1, stool 1×1 (reuse 2 bản); 4 hướng nếu bất đối xứng | Pilot P0 | đúng footprint, depth, pivot, sáng trên-trái |
| AP04 | Upgrades | machine 1×1, storage 2×1, kiosk 2×2, shop 3×3 | P0 | catalog, entitlement tách visual, path |
| AP05 | Furniture | table 1×1, bench 2×1 | P0 | đúng footprint; không đổi gameplay |
| AP06 | Decor | plant/lamp/sign/fence 1×1; floor/canopy 2×2 | P0 | floor base layer; fence blocks; canopy occlusion |
| AP07 | UI currency | Tiền: giấy xanh hư cấu; disabled grayscale | Pilot P0 | đọc được 24/32/48/64px; không thật, không Gold |
| AP08 | HUD/tools | icons Xây dựng, Mua sắm, Kho, Menu, Báo cáo + shop status/capacity theo kit | Pilot P0 | cùng material, readable, no baked labels |
| AP09 | Products/supplies | coffee, milk, cà phê đen, cà phê sữa, cup prop | Pilot P0 | chỉ SKU/recipe có thật, prop anchor |
| AP10 | World/NPC | 1 base stylized cartoon, neutral/happy, clothing/skin variation không gắn chi tiêu | Pilot P0 | 3–4 đầu thử, 4 hướng thử, silhouettes |
| AP11 | NPC motion tối thiểu | idle, walk, receive/carry, sit/drink pose; order/serving reuse | Pilot P0 | ground contact, cup on confirmed event, reduced motion, no income |
| AP12 | UI surfaces | component material cream/green, rim/shadow, texture tối giản; button/card/sheet/dialog & state | P0 | không raster cả UI hoặc chữ; theme token |
| AP13 | Catalog thumbnails | từng SKU catalog, cùng camera/light | P0 | thumb scale/alpha/readability, đúng tên/footprint |
| AP14 | Hub/visit thumbnail | P1 public snapshot read-only (không tạo shop ngành mới) | P1 design pending | auth/permission, hidden unavailable |

## Quy cách handoff
Naming đề xuất prod/art/{category}/{sku}/{sku}_r000.png, r090/r180/r270; NPC npc_base01_walk_r000_000.png. PNG RGBA/sRGB, source master riêng; atlas/WebP chỉ sau benchmark. Từng asset có ID, source/version/license, catalogSku hoặc null, environmentOnly, dimensions, rotation, footprint, groundAnchor/trimOffset/depthAnchor, layer, animation metadata (loop/frame/prop nếu có), trạng thái review thực; dùng template ART_ASSET_MANIFEST.template.json, không điền thông số giả. No baked text/HUD/token. Tất cả projection 2:1 fixed camera proposal và lighting upper-left. Footprint độc lập bounding sprite; test depth sort, overlap canopy, sombra/alpha fringe, pivot, seam, mobility và DPR. Không chọn engine/sprite format chính thức trong D.4.

## Animation
Reuse base và clip/pose tối thiểu; idle/walk/receive/carry/seated trước, order/serving/drink reuse/pose nếu cần. Chỉ neutral/happy đơn giản; không lip sync, facial rig, procedural hand IK, physics cloth/hair, crafting animation riêng hoặc queue mechanic. 4 hướng, frame count/FPS/texture/performance budget **TBD technical spike**. Cup anchor gắn theo event sale confirmed; renderer không mutate state; tắt animation/reload/background/reduced motion không đổi kinh doanh, không replay mọi sale offline. AN01–AN07 acceptance theo ANIMATION_HANDOFF. Nếu art pack không đồng nhất, dừng bulk, chọn lại phương pháp source/bake.
