> **v0.15 / TASK-005B.2:** Pack ảnh/điểm neo và prototype thử tại docs/art/calibration/TECHNICAL_ASSET_CALIBRATION_v0.15.md. 61/61 kiểm tra dữ liệu/logic/mock/headless pass, chưa production-ready; giữ nguyên nguồn, chưa camera 4 hướng/ly rời/device QA/license. TC01–04 chờ review, 005C blocked.

# Cập nhật TASK-005B v0.14
AP01/03/07/10: visual pilot đã duyệt, bản thử calibration. AP02/08/09/11: nguồn prototype (4 park props, 9 icon, 4 frame walk 1 hướng + pose/turnaround); không runtime-ready. AP04/05/06/12/13/14 còn chưa production. Xem docs/art/calibration/ASSET_CALIBRATION_SPEC.md. AC01–06 In Review; gate kỹ thuật mở, bulk blocked.

---
# Cập nhật TASK-005A v0.13
Bộ starter pilot có 5 nguồn PNG một góc nhìn; review AT01–AT06. Chưa có runtime-ready export, NPC motion/rig, kho atlas, pivot hay camera đo chính xác. Giữ nguyên quy cách đây; xem docs/art/pilot/PILOT_ASSET_SPEC.md và manifest.

---
# Animation Handoff — Agent 04 → Developer
Nguồn NPC_ANIMATION_CATALOG.md, NPC_BEHAVIOR_STATE_MACHINE.md, ART_ASSET_GUIDELINES.md; gameplay Economy, Building, Catalog. Không đổi D/E/U.
| Check | Kết quả cần đạt ở asset/implementation |
|---|---|
| AN01 | Idle, walk, receive/carry, seated/drink đọc được ở phone và desktop; reuse clip |
| AN02 | Chân/pivot giữ ground contact, camera; không xuyên props; ngồi đúng ghế |
| AN03 | Cốc gắn tay sau visual receive, không hiện cho giao dịch chưa xác nhận; renderer không mutate coin/kho |
| AN04 | Dùng chung base; 2 expression đơn giản; không complex facial animation |
| AN05 | Layout đổi, thiếu hàng, mất mạng/reload, hide app hoặc giảm motion không đổi gameplay |
| AN06 | Đo frame time, texture/CPU/memory thiết bị thấp trước tăng mật độ; budget TBD |
| AN07 | Không replay mọi sale offline khi quay lại; report server thật; không bonus |

Asset manifest chưa có model/sprites; chọn rig 3D → bake hoặc sprites ở technical spike. Export naming theo art guideline; metadata state, direction, frame index/fps nếu dùng sheet, prop anchor, ground anchor, loop, provenance, review status. Không khai giả. Không đòi animation production trong D.1. Open: engine, số hướng, clip length, asset budget, accessibility test thiết bị. Ready with open questions ở mức art brief; chưa ready tích hợp runtime.
