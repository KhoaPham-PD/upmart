# TASK-005B.3 — Camera & Direction Consistency
Version 0.16 · 16/12/2026 · Agent Art / Technical Art · **In Review**

## 1. Mục tiêu và giới hạn
Kiểm chứng quy trình từ một hình học gốc duy nhất sang bốn hướng thực, cùng kích thước/ánh sáng/camera; giải quyết ảnh xoay/méo và sai hướng trong atlas v0.15. Không thay hình ảnh đã duyệt: Vietnamese Street Life + Stylized 3D Cartoon Character, đèn LED Việt Nam, ghế đỏ 120%, ghế công viên 145%, Cash tiền giấy hư cấu, Gold hậu MVP. Không thay grid, footprint, economy, NPC logic hoặc phạm vi MVP. Asset 3D mới chỉ là **proxy kỹ thuật** cách ly; không thay atlas active.

## 2. Camera contract
- Blender 4.3.2, Cycles CPU, camera orthographic, azimuth 45°, elevation 30°; orthographic width 2.828427, canvas 512×512 RGBA, 2 physical px / logical px. Tỷ lệ diamond 2:1, logical tile 128×64.
- Game +X = Blender +Y, Game +Y = Blender +X. Kiểm đo trực tiếp ma trận camera: +X logical=(64,32); +Y=(-64,32). Gốc chiếu chung trên bản 512² là (256,419.0378) physical px.
- Game projection tại origin (640,180): screen=(640+64(x−y),180+32(x+y)). Depth sort theo x+y và điểm neo ổn định; cần kiểm occlusion thật.
- Ánh sáng/color management cố định trong source. Không lật đối xứng, không shear, không fit riêng từng hướng.

## 3. Source & atlas
`assets/camera_v016_proxy/camera_proxy_master.blend` là source chỉnh sửa được. Cart: một mô hình; NPC: một mô hình với các nhóm chi cơ bản; cup: một mô hình độc lập. Không phải rig production. 25 PNG nguồn: 4 cart + 4 idle + 16 walk + 1 ly. Cycles 16 samples, chưa denoise; nhiễu nhẹ và hình học đơn giản là chủ ý kiểm kỹ thuật.
| Cart | Blender yaw | Footprint test | Pivot |
|---|---:|---|---|
| A | 270° | 2×1, trục X | (2.5,3) |
| B | 0° | 1×2, trục Y | (2,3.5) |
| C | 90° | 2×1, trục X | (2.5,3) |
| D | 180° | 1×2, trục Y | (2,3.5) |

| Direction | Yaw | Render clips |
|---|---:|---|
| DR (xuống phải) | 0° | idle + 4 walk |
| DL (xuống trái) | −90° | idle + 4 walk |
| UL (lên trái) | 180° | idle + 4 walk |
| UR (lên phải) | 90° | idle + 4 walk |

`manifest.json`: source hashes, original crop, rect, per-frame anchor, yaw, state. `atlas_proxy.png` 2048² RGBA, 4px guard bands, alpha trim không resize; offsets = projected ground anchor − trim origin. Sprite render scale .5 × displayScale. Atlas proxy 16 MiB decoded RGBA, không cộng vào tải game hiện hành. Source bitmaps không load tất cả ở runtime. Chưa benchmark memory/FPS.

## 4. Animation MVP / handoff
Walk 4 frame/quadrant, preview 6fps (~0.67s loop); idle static. Tạm đo sole bounding minimum Z=0; **không tương đương foot-lock**, không claim stride khớp motion. Preview đứng tại chỗ để test hướng, không tác động giao dịch. Prop ly tách riêng; nhận sản phẩm/giữ ly cần hand anchor, occlusion và pose contact trước production. Biểu cảm đơn giản có trong phạm vi đã duyệt, chưa triển khai ở proxy. Không tăng độ phức tạp animation. Reduced-motion dùng idle; hidden tab dừng phát. Không tạo thêm đồ uống/SKU.

## 5. Review & reproduction
- `design/CAMERA_DIRECTION_REVIEW_v0.16.html`: mở offline trong Chrome/Edge/Firefox; chọn xoay xe, hướng NPC, walk/idle, bật tắt lưới/anchor, chạy/dừng. Asset nhúng trực tiếp.
- `design/CAMERA_DIRECTION_REVIEW_v0.16.png`: ảnh ghép các ảnh render thật từ Blender; không phải screenshot gameplay hoàn chỉnh.
- `design/NPC_DIRECTION_WALK_PROXY_v0.16.gif`: 4 hướng chạy vòng đồng thời.
- `qa/camera_v016/bake_proxy.py`: Blender master/bake script; `pack_and_verify.py` tạo atlas/manifest và kiểm camera; `build_review.py` tạo HTML/PNG/GIF; `check_review.js` chạy mock; `godot_spike/check_proxy.gd` kiểm import tài nguyên.
- Chạy từ repository: xem tham số đầu các script. `python qa/camera_v016/pack_and_verify.py`; `python qa/camera_v016/build_review.py`; `node qa/camera_v016/check_review.js`; `godot --headless --path qa/camera_v016/godot_spike --script check_proxy.gd -- <absolute proxy dir> <absolute technical_v015 dir> <absolute report json>`.
- Kết quả 42/42: 17 camera/PNG/atlas + 17 DOM/canvas mock + 8 Godot headless resource. Riêng furniture integration 20/20. JSON QA lưu tại các thư mục tương ứng. Godot chỉ spike resource, chưa chọn engine. Không có browser/device render test thực.

## 6. Gate — không bulk
| ID | Review | Trạng thái |
|---|---|---|
| CD01 | Projection 2:1, camera cố định, scale/pivot ổn định | Technical test pass; owner review |
| CD02 | Bốn góc xe từ một master và footprint hai trục | Technical test pass; owner review |
| CD03 | Idle/walk 4 hướng và ly tách | Technical test pass; owner review; contact pending |
| CD04 | Atlas, QA và handoff | Technical test pass; owner review |

Gate production vẫn blocked: xây master production đúng concept đã duyệt (không dùng proxy làm art final), kiểm visual match, foot-lock/seat/hand anchor, occlusion, repeat nền, device/browser thật, performance, accessibility và license thương mại. Art, QA và Developer phối hợp TASK-006 architecture spike để lựa chọn pipeline/engine và tạo vertical slice nhỏ, trước khi mở bulk TASK-005C. Không chuyển các mục chưa duyệt thành Approved.
