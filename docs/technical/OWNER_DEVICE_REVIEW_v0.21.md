# TASK-006C.2 — Tổng hợp QA thực tế Owner, checkpoint v0.21
17/12/2026, giờ Việt Nam. Bản game được đo: 0.20-device-qa. v0.21 là phiên bản tài liệu/checkpoint, không có runtime hoặc art mới. Vai trò Director, QA, Backend trong phiên (không có agent độc lập).

## Nguồn và diễn giải
Owner gửi trực tiếp `CA_PHE_NHO_DEVICE_QA_v0.20_report.json`; bản sao nguyên byte tại `qa/owner_evidence/`. SHA-256: `feb76a4736243cb3da34a3b958a15f527756d4493cdf8fd60fffdb9e3ef65df1`. Đây là báo cáo do công cụ QA xuất, chứa đo geometry/RAF và trạng thái tự chọn của người kiểm thử. Không có browser/OS/device model/input type, ảnh, video, log backend, run manifest hay hash game trong JSON. Không suy diễn thiết bị vật lý, trình duyệt cụ thể, việc chạy bản clean, hoặc kiểm thử độc lập. Thời điểm xuất 2026-12-17 06:55:25 UTC (13:55:25 ICT). Notes rỗng.
- Viewport 1680×938 CSS px, DPR 2; app 1600×1006.7, canvas 1200×722, panel 350×724. Tài liệu và app không overflow ngang; app cao hơn viewport 68.7 px, có thể cuộn dọc, không mặc định là lỗi. Không có dữ liệu khả năng cuộn trên mobile.
- 7 nút được ghi nhận; chiều cao nhỏ nhất 44 px, chiều rộng nhỏ nhất 65.09 px, không mục nào dưới 44. Không suy rộng sang toàn bộ màn hình.
- Đo 15 giây hoàn tất; 900 callback intervals, approx 60/s, p95 17.6 ms, 0 khoảng trên 33.33 ms. Chỉ là nhịp callback RAF trong phiên desktop-class ngắn; không đo render GPU, memory, pin/nhiệt, thời gian 5 phút.
- 12/12 trường manual có status pass. Đây là ý kiến Owner, không phải 12 test automation hoặc 12 môi trường kiểm tra. C04/M01–M04 được ghi nhận phản hồi tổng quan tích cực, không có subscenario contact/occlusion độc lập.
- 178 nhóm/fixture automation v0.20 đã qua ở phiên trước; không cộng 12 manual vào automation. Không có browser test do Agent chạy. Không có runtime sửa đổi sau report.

## Đối chiếu từng điểm
| ID | Owner khai báo | Evidence được chấp nhận / giới hạn còn lại |
|---|---|---|
| C01 | pass | Quan sát khởi động v0.20; desktop-class. Phone/clean build chưa rõ. |
| C02 | pass | Review nhập hàng tích cực; không có log amount/cancel riêng; fixture tự động v0.20 có. |
| C03 | pass | Review bán hàng tích cực; không có ledger screenshot; parity/domain fixtures có. |
| C04 | pass | Review NPC tích cực trên phiên Owner. Không có ảnh/video từng carry/receive/seat, 4 hướng hoặc M01/M02 occlusion. Giữ art/motion nguyên. |
| C05 | pass | Review đổi giá tích cực; không có log biên giờ; automation v0.20 có. |
| C06 | pass | Review xây dựng tích cực; không có ghi nhận invalid/rotate/touch riêng. |
| C07 | pass | Review lưu lại tích cực; không chứng minh persistence server hoặc qua origin. |
| C08 | pass | Desktop-class geometry không tràn ngang; 7 target đạt. Không có báo cáo viewport 360/390 hoặc touch device, sheet/keyboard. |
| C09 | pass | Owner đánh giá đạt; không có log keyboard focus, reduced motion bật, screen reader; report reducedMotion=false. |
| C10 | pass | Manual status ghi nhận nguyên văn; QA HTML standalone chỉ demo, không có server URL/HTTP/ledger/disconnect/restart log. 15 local automated reliability groups v0.20 là chứng cứ khác. Không chứng nhận backend thật. |
| C11 | pass | 15s RAF đo tốt; chưa đủ 5 phút trên desktop + low/mid mobile, memory/thermal. |
| C12 | pass | Owner đánh giá người chơi mới, không có cohort/quan sát PT01–07; không thay thế người chơi độc lập. |

## Gate decision
- Ghi nhận **Owner desktop-class review positive (12/12 tự khai)**, chuyển từ “không có report” sang “partial evidence / In Review”. Không tự promote v0.20 lên release hay thay baseline art/playable v0.18.3 đã duyệt. Runtime v0.20 giữ nguyên.
- 006C.1 local reliability có automation; 006C.2 còn thiết bị/visual/playtest. Có thể thực hiện 006C.3 **chuẩn bị thiết kế kiến trúc account/online/deploy** như scope task 006C cho phép, không mở P1 implementation, bulk 005C, payment, hosting công khai, hay đóng gate P0.
- Quyết định D-001–018, E01–08 trial, U01–08, V01–10, ART_LOCK không thay. Không coi upload là phê duyệt stack, bản release hoặc quyết định mới.

## Bổ sung bằng chứng còn lại (không cần lặp lại toàn bộ desktop)
1. **Thiết bị mobile**: mở cùng QA HTML trên mobile browser thực thi JS, đo lúc portrait, thử nhập hàng → đổi giá → đặt ghế → reload, cuộn sheet và xác nhận/hủy. Nếu có thể thử 360/390 CSS px, sheet + bàn phím. Export JSON; ghi note OS/browser/model chung, input touch, mục blocked nếu không chạy được. Không cần tên/serial.
2. **Phiên ổn định 5 phút**: chơi trên desktop và mobile, không chỉ để yên; ghi lag/giật/đóng tab bất thường; đo 15s ở đầu/cuối và ghi notes, không tuyên bố đo GPU/pin. Check focus Tab/Escape, reduced motion, screen reader nếu có. Nếu thấy contact NPC không tự nhiên ghi hướng và thao tác, clip tùy chọn.
3. **Server local**: developer sử dụng Node 24 + môi trường browser phù hợp; thử hai client cùng một plot, mạng mất sau confirm, reload tab/replay/DB restart. Ghi server log đã lọc và ledger invariant. Không đưa server spike ra internet. C10 có automation nhưng vẫn cần browser/server test.
4. **Playtest**: mời người chơi mới (PT01 10–15 là mục tiêu thử), quan sát không hướng dẫn; lưu thời gian first action/sale, lỗi UX, recovery/build, phản hồi. PT02/03/07 cần thời gian; không dùng Owner review thay cohort. Chi tiết docs/PLAYTEST_BACKLOG.md.

## Bàn giao
Xem `ONLINE_ARCHITECTURE_PREP_v0.21.md` và `tasks/TASK-006C3-ONLINE-READINESS-DESIGN.md`. Next actionable: review thiết kế online và chạy các test còn thiếu, sau đó Owner quyết định P0/P1 gate. Không đổi gameplay/art.
