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

# Review TASK-005B.2 — Technical Asset Calibration v0.15
Owner đã yêu cầu tiếp task; không ghi nhận duyệt toàn bộ AC ngoài mẫu đèn đã duyệt.
| Mục | Nội dung cần review | Đề xuất |
|---|---|---|
| TC01 | Tỷ lệ scene 8×8, cart, ghế, đèn, nền và các mark | Duyệt visual prototype; pivot/occlusion chưa nghiệm thu |
| TC02 | Bốn frame walk DR, pose tĩnh 4 hướng, receive/carry/seated; giảm chuyển động | Duyệt mức motion tối giản; không coi là clip 4 hướng production |
| TC03 | UI icon Cash, chọn/disabled/focus; zoom/lưới/điểm neo | Duyệt cách kiểm thử; device layout còn QA |
| TC04 | Tách atlas active/candidate, camera/bake thống nhất và handoff | Duyệt định hướng kỹ thuật thử, không chốt engine |
TC01–TC04 **Pending Owner review**. Vui lòng đánh giá hình ảnh/HTML, không cần review code. Owner có thể chỉ ra sửa riêng phần nào; không sửa các asset đã duyệt khác.
## Gate
- Source integrity, atlas packing, math, flags, headless resource import: pass ở mức prototype (61/61 tổng).
- Camera thật 4 hướng cart, walk 4 hướng, cup prop/seat contact: pending.
- Browser/mobile/device rendering/pan/zoom, performance/contrast/focus, license thương mại: pending.
- AC05 riêng LED Approved visual; AC01–AC06 tổng thể chưa duyệt. TC không thay thế AC hay technical production QA.
- TASK-005C Blocked; tiếp theo đề xuất camera consistency và spike architecture, không sản xuất hàng loạt.
