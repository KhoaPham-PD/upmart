# TASK-006B — Motion & Gameplay Hardening
16/12/2026 · v0.18 · In Review · Agent Technical / Art / UX / QA

## Mục tiêu
Owner quan sát NPC lúc đi lúc lướt ở v0.17, xác nhận tiếp tục task. Giữ nguyên GDD, D-001–018, E01–08, U01–08, V10, item catalog, Cash/Gold, phạm vi MVP, asset approved và source v0.17. Không coi đây là UI/art cuối hoặc release.

## Lỗi và cách xử lý
- v0.17 dùng walk DR nhưng idle cho DL/UL/UR, carry tĩnh dịch chuyển; đồng hồ chọn frame độc lập tốc độ dẫn đến foot sliding. Sale animation có thể khởi tạo lại ở đầu đường, timeline cũ dùng duration cố định dù route độ dài khác nhau.
- v0.18: candidate rig từ hình học cách ly v0.16, analytic two bone IK, root movement khớp stance. Camera trực giao 45°/30°, 2:1; 256×256 RGBA (logical tile 128×64 diamond); 80 actual renders từ một model, 8 walk + 8 carry mỗi hướng, 4 idle/receive/hold/seated mỗi loại. Cup prop đi theo hand, không phát hành art mới. 2048×1024 atlas với guard 4px. Không sửa/ghi đè ảnh approved. 
- Motion contract: full gait cycle 0.5 tile, 8 frames/cycle, 16 samples/tile, pace 0.82 tile/s (~13.1 displayed frames/s). Sample root position **cùng bước** với lựa chọn frame theo quãng đường, không dùng sprite idle để dịch chuyển. Các frame giữ nguyên trong khoảng sample (sprite cadence không continuous interpolation); stance ankle/sole point trên mặt đất cố định giữa các khung tiếp đất. Tọa độ đo trên proxy, không phải xác nhận mọi pixel chân vật lý trên thiết bị. Dừng/đổi hướng ở góc: wait 0.12s tại điểm, hướng mới; không tween idle.
- Journey: tới xe → đợi → nhận ly chỉ khi sale đã confirm → đi tới ghế với ly → bước vào ghế → ngồi → đứng → rời ghế → đi ra. Một NPC minh họa, không 1:1 số ly. Sale khi NPC đang đi được queue thành 1 lượt minh họa, không teleport hoặc bắt đầu lại path. Không có sale không nhận ly/carry/sit; settlement không phụ thuộc animation. Stools mới render seat marker hip registration; bench hold tại access point, không claim bench seating hoàn thiện. Sit/stand là chuyển pose cơ bản, **chưa tween IK đầy đủ**, cần review foot/seat contact khi ngồi/đứng. Layout commit thay đổi tạo lại journey ở entry, không bảo đảm replan từ vị trí cũ (chưa production).
- Hidden tab reset time; frame dt clamp 0.25s tránh visual jump. Reduced motion static NPC; không thay economy.
- Source: assets/motion_v018/motion_candidate.blend, bake_metadata.json, PNG, atlas_motion.png, manifest.json; regenerate from original proxy .blend with qa/motion_v018/bake_motion.py, pack_motion.py. Technical candidate default trong v0.18 để review; không phải replacement art final. Giữ v0.17 để so đối chiếu. Chất lượng nhân vật, ánh sáng và sampling noise chưa đạt concept high-fidelity.

## UI / park improvement
- park_floor_candidate.jpg composed from approved ground raster + external grey/tan paving, lawn, decorative seam. Approved plot boundaries 8x8 and origin unchanged. park_decor.json duplicates approved tree/planter sprites ngoài plot, non-interactive; original cart A, ghế đỏ x1.2, bench x1.45, Vietnamese LED unchanged. Không ảnh hưởng ownership/collision/cost. Asset chưa có của catalog / cart rotation khác vẫn placeholder. Background chưa phải môi trường rich-final; crop trees near boundary and decorative occlusion need review.
- Cream/green tactile HUD, cards and toolbar polish; mobile remains previous compact layout with style polish. Retain draft quantity/price khi đổi panel hoặc refresh/test hour; success clears only related draft. Ghost stays on failure; no new gameplay controls, +1h/+24h are lab tools. Demo localStorage uses separate v0.18 key (not migrating v0.17).
- PARK_GAMEPLAY_REVIEW_v0.18.png static raster composition; NPC_GAMEPLAY_MOTION_v0.18.gif controller-sampled motion; NPC_GAIT_4_DIRECTIONS_v0.18.gif view same actual samples on plain ground. These are asset composites, not browser screenshots or device QA.

## Kiểm thử
| Gate | Kết quả |
|---|---|
| Asset/stance/atlas actual bake | 8/8, max stance marker drift 0.000000 tile to recorded precision (threshold 0.00002); sole marker Z 0 to recorded precision |
| Motion controller and atlas pixel markers | 13/13; distance, four headings, carry, turns, event queue, route, pause, no economy mutation |
| Domain/SQLite/local HTTP regression | 27/27; core.js byte-identical to v0.17 |
| UI standalone actual JS / DOM Canvas mock | 13/13, including drafts and motion atlas |
| Python independent settle kernel vs JS | 92/92 fixtures: 42 prices × two parity conditions + 8 long-run 90-day; same epsilon/absolute-hour convention; no claim entire v0.3 policy simulation reproduced |
| Browser desktop/mobile/actual device | Pending: Chromium launcher lacks binary, not browser E2E or FPS test |

Total 153/153 automated checks/fixtures. Asset/pose coordinate tests != acceptance on actual device. No real backend deployment, auth, P1 Shared Hub, payments, engine final decision. Keep 005C blocked until production art/device/rights. QD02/03/04/05/07 still open partially; QD01/06 unchanged.

## Open review M01–M04
M01 four-direction cadence / carry; M02 stop-turn-receive-seat; M03 environment/HUD visual direction, not art approval; M04 core loop on file/real browser. Owner should open HTML and use stock purchase then +1h. Next 006C: real-browser mobile + production character rig/look, contact/occlusion, initial session & authoritative backend hardening; only when ready move full MVP implementation. Do not reopen economy rules.
