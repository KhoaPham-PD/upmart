# TASK-005B.2 — Technical Asset Calibration v0.15
16/12/2026 · Agent 04 Art / Agent 03 UX/UI / technical spike · **In Review — chưa đủ production gate**

## 1. Phạm vi và nguồn
Owner yêu cầu “ok bây giừo hãy đến task tiếp theo đi” sau khi duyệt riêng đèn LED Việt Nam ở v0.14.1. Cho phép thực hiện technical spike 005B.2, không tự đánh dấu AC01–AC06 đã duyệt. Giữ D-001–018, E01–08, U01–08, V10; không thay GDD, economy, catalog, building, Visual Direction, HUD/tiền Cash. Gold hậu MVP. Plot 8×8, xe 2×1, 2 ghế 1×1, khách NPC; môi trường ngoài plot không tương tác. Đây là demonstrator art, không phải nền tảng game online.
Nguồn: `assets/calibration/manifest.v0.14.1.json`, 12 PNG gốc có SHA256; không chỉnh sửa PNG master. Các ngưỡng kỹ thuật dưới đây là **đề xuất thử**, không chốt engine/kiến trúc hay luật game.

## 2. Asset pack và contract
`assets/technical_v015/manifest.json` là manifest của technical spike; không thay manifest nguồn. Cấu trúc asset:
| Page | Kích thước pixel | RGBA decoded estimate | Trạng thái |
|---|---:|---:|---|
| atlas_world.png | 2048×1024 | 8 MiB | 19 vùng world |
| atlas_hud.png | 1024×512 | 2 MiB | 10 vùng HUD (Cash, 5 action, 4 product/supply) |
| plot_ground_8x8.png | 2048×1024 | 8 MiB | Nền liên tục 8×8, một render surface |
| atlas_candidate.png | 1024×1024 | 4 MiB | 4 mẫu xe quay chưa chuẩn; tách khỏi active |
| **Active** | 3 page | **18 MiB** | 29 vùng atlas + surface nền |
Mỗi atlas PNG RGBA, sprite ID ổn định, không xoay region, guard trong suốt 4 px mỗi phía, không extrude cạnh, không mipmap trong prototype. Dùng linear filtering và giới hạn sampling vùng, cần kiểm fringe/bleed trên renderer thật. Giữ màu/alpha nguồn, uniform scale crop; xử lý ảnh để xuất atlas, không tạo hình mới. Page candidate chỉ nạp cho gallery review, **không nạp vào scene runtime**. Tổng CPU decoded của 12 source master nếu nạp tất cả: 75,515,300 bytes (~72.02 MiB), active xuất thử 18,874,368 bytes (18 MiB; giảm 75.01% so với cách nạp toàn bộ source). Đây là so sánh ước tính dữ liệu RGBA chưa nén, **không phải footprint GPU/browser hay benchmark thiết bị**. HTML nhúng cả candidate để review, base64 làm tăng file size.

Fields:
- `pages[key]`: path tương đối manifest, size [W,H], sha256, decodedRGBABytes, fileBytes; guardPx với atlas.
- `frames[id]`: sourceKey, sourceCell, sourceRect [x,y,w,h] ở ảnh gốc; sourceSha256, sourceScale (physical/source px), size [w,h], page + rect [x,y,w,h] trong atlas. `anchorPx` [x,y] trong region **physical px**, `marksPx` optional (seat, hipSeat, handEstimate), status. Không dùng bbox làm collision.
- `projection`: grid 8×8, logical 128×64, density 2 (export 2 physical/logical px). Scene origin tham chiếu (640,180) trong canvas 1280×800 logical; layout fit/zoom độc lập.
- `scene`: cart [2.5,3] footprint cells (2,3),(3,3); stool [2,5],[4,5]; props tree/planter/bench/lamp ngoài biên render, không SKU; depth tested ở layout cố định, không thay luật placement.
- Active lamp dùng sourceKey lamp_vn, SHA nguồn khớp. Vùng đèn cũ environment:2 không xuất. Cả bốn sample cart_turnaround được cách ly, cart A nguồn pilot xuất riêng.

## 3. Camera, ground, scale và anchor
Projection: sx=640+(x−y)×64; sy=180+(x+y)×32. Inverse a=(sx−640)/64, b=(sy−180)/32; x=(a+b)/2, y=(b−a)/2. Pick làm tròn theo center (floor(v+0.5)), từ chối ô ngoài [0,7]. Grid logical != kích thước hiển thị trên phone. Footprint quản lý độc lập sprite. Hướng +x DR, +y DL, −x UL, −y UR. 2:1 chỉ là camera render target, **không khẳng định camera ảnh AI đúng 30°**.
Ground: lấy tile master đã duyệt, kéo lên surface 2048×1024, fill nền cùng màu bên dưới và áp diamond mask. Toàn 64 ô trên một texture, không clip thành tile riêng lẻ. Grid là line overlay có thể tắt; test alpha trong diamond nội bộ opaque. Không kết luận tile repeat/seam texture cho nhiều plot/biên ngoài (mẫu texture được kéo trên toàn plot). Giữ nền đồ họa, không đổi hệ thống grid/building.
Chiều cao logical reference: cart 225, stool 60, NPC đứng ~160; walk dùng **một scale chung** từ median chiều cao alpha; pose receive/carry dùng cùng scale nhóm action, seated 0.75 do source tự cân đầy ô. Tất cả là tham số pilot, không phải chiều cao vật lý. Ground anchor của cart/stool theo vùng bánh/chân ước lượng, walk body-root/ground datum theo kiểm ảnh, receive x theo thân (không theo cánh tay duỗi); lamp chân đế nguồn đã duyệt. Mark hip-to-seat căn toán học, pose ngồi có thể cần sửa chân/độ sâu/scale. Hình static cho thấy chân và ghế gần tiếp xúc; chưa pass foot sliding hoặc occlusion mọi layout.
Draw: atlas rect → destination=(screen−anchorPx/2), width,height=rectSize/2. Đối với seated, world ground origin giữ nguyên; vị trí draw anchor actor = stoolGround + (seat−stoolAnchor−hipSeat+actorAnchor)/2. Render stool trước seated actor. Stable order theo depth minh họa (x+y, cart far edge + epsilon), tie bằng ID. Chưa xử lý mọi overlap/sự kiện build. Shadow chỉ render.
Scene này giữ cart A. Không xoay raster để tạo góc B/C/D. Mẫu bên/sau gần chính diện; cần camera/geometry đồng nhất (đề xuất dựng 3D stylized rồi bake 4 hướng từ cùng camera/ánh sáng, hoặc sprite vẽ nhất quán có review 4 hướng). Không chọn engine ở đây.

## 4. Animation contract và giới hạn
| State | Prototype | Fallback/điều kiện |
|---|---|---|
| Idle | Pose theo DR/DL/UL/UR | static nếu reduce |
| Walk | DR 4 frame cùng scale, 6 FPS preview | DL/UL/UR pose idle di chuyển; không mirror túi, chưa walk thật 4 hướng |
| Receive | pose đưa tay, biểu cảm vui | chỉ sale confirmed demo; chưa có prop rời |
| Carry | pose cầm ly baked dịch chuyển | không là gait carry, chưa có nhiều hướng |
| Seated/drink | pose ly baked, hip mark căn với seat | chỉ confirmed, pose đơn lẻ; sự kiện ghế/path thật TBD |
| Exit | path thử về entry | không confirmed: không cốc, dùng walk fallback |
| Reduced motion | tĩnh từng phase, bỏ gait frame switching | page hidden tự pause; không replay offline |
14.8s và 6 FPS là tham số review, không thêm thời gian phục vụ, công suất, doanh thu hay logic bán hàng. Không tạo order/serve mới. Renderer chỉ đọc flag demo, không mutate Cash/kho, không mạng/backend. Giữ NPC_ANIMATION_CATALOG, NPC_BEHAVIOR_STATE_MACHINE và AN01–07. Prop ly độc lập + anchor bàn tay phải được sản xuất/kiểm visual trong cùng pipeline; không lấy icon ly HUD làm world prop rồi gọi là production.

## 5. Review UX và QA
`design/TECHNICAL_ASSET_REVIEW_v0.15.html` độc lập, có ảnh nhúng. Download rồi mở desktop/mobile browser; bản PNG bên dưới tránh lỗi preview HTML. Chế độ cycle, walk, idle, receive, carry, seated; selector hướng chỉ dùng cho walk/idle. Play/Pause/Reset; scrub timeline; confirmed demo; reduce; grid; anchors; chọn cell qua canvas click/phím mũi tên, zoom cuộn ngang trong viewport. Không có màn build/mua hàng; icon HUD button chỉ biểu diễn focus/selected/disabled đồng bộ Cash. Các nút min 44 CSS px, card được stack dưới 820px, có safe-area padding; **chưa kiểm CSS trên trình duyệt thực**, tile touch nhỏ khi fit mobile, pan/zoom cần test thực QD02.
Ảnh trực quan: `design/TECHNICAL_ASSET_SCENE_v0.15.png`, `design/TECHNICAL_ASSET_MOTION_v0.15.png`. Ghép raster bằng PIL từ atlas; không phải ảnh chụp HTML/Godot. 2 ảnh kiểm trực quan. GIF NPC_WALK_DR_v0.15.gif: 4 frame cùng tỷ lệ/anchor cố định, loop 6 FPS (không nội suy).
| QA | Kết quả | Phạm vi |
|---|---:|---|
| pack_qa.json | 22/22 PASS | Hash/PNG RGBA, 33 ID, bounds/nonoverlap/guard, anchor bounds, opaque plot, 18MiB estimate, gait shared scale |
| scene_qa.json | 15/15 PASS | 64 centers roundtrip, grid/path/4-neighbor, 5924 state combinations, confirmed/reduced, seat registration, depth, quarantine |
| review_qa.json | 15/15 PASS | Node VM giả lập DOM/Image/RAF/Canvas: controls, gallery, scrub, visibility, keyboard, selected/disabled |
| godot_qa.json | 9/9 PASS | Godot 4.8 headless: ImageTexture & AtlasTexture, 29 active regions, Sprite2D scene node, 4 frame swap, projection |
| Total | **61/61 PASS** | Kiểm tra dữ liệu/logic/headless/mock; không phải production QA |
| Browser / device | NOT RUN | Chromium wrapper thiếu binary; không có xác nhận CSS actual, device FPS/memory, Web export, texture GPU |
Godot headless dùng dummy rendering, không render framebuffer, rig/animation players, Web/mobile export hay benchmark. Godot là công cụ kiểm import hiện có, **không phải quyết định engine chính thức**; TASK-006 còn mở. PNG review ghép từ atlas với math tương ứng, không thay thế browser/device test.

## 6. Developer handoff
Từ thư mục studio (Python Pillow+NumPy, Node, Godot CLI tùy chọn):
```sh
python qa/technical_v015/build_pack.py
python qa/technical_v015/check_pack.py
node qa/technical_v015/check_scene.js
python qa/technical_v015/build_review.py
node qa/technical_v015/check_review.js
python qa/technical_v015/render_review.py
python qa/technical_v015/check_browser.py # NOT_RUN nếu thiếu Chromium
godot --headless --path qa/technical_v015/godot_spike --script check_import.gd -- "$(pwd)/assets/technical_v015" "$(pwd)/qa/technical_v015/godot_qa.json"
```
Đọc manifest; chỉ load world/hud/ground cho scene. Map sprite bằng stable ID. Không scale footprint theo bounding box. Khi resource lỗi, ẩn visual hoặc placeholder an toàn; không đổi giao dịch, kho hay trạng thái quán. Bảo toàn master + SHA; regen khi nguồn được duyệt. Các tiêu chí này chưa chốt tech stack.
Handoff readiness: **Ready with open questions cho spike; Not ready cho production**.
- Art: chuẩn camera/turnaround cart, walk 4 hướng + cup prop, chân/seat, biểu cảm đơn giản.
- Technical Architect (TASK-006 spike/QD02,03): chọn engine/platform path, camera/bake/export and memory budgets, test actual viewport/touch/occlusion, 4 hướng SKU, benchmark.
- QA (QD07): thực hiện matrix thiết bị desktop/mobile, contrast/focus icon (24/32/48/64px), performance/frame time/texture sampling/edge, accessibility reduced motion, hide/reload, test layout changes và giấy phép thương mại AI asset.
- Không tác động playtest economy; không add gameplay. Giữ lại các vấn đề kiểm người thật trong PLAYTEST_BACKLOG hiện có.
- Owner: review các mục TC01–TC04 (bên dưới trong REVIEW_005B_2.md). Không suy diễn xác nhận tổng AC01–AC06. **Không mở 005C** cho đến khi gate camera/rotation, motion, runtime/device, license và review đủ. Hướng tiếp theo đề xuất: 005B.3 Camera & Direction Consistency + TASK-006 technical spike, chưa phải bulk.
