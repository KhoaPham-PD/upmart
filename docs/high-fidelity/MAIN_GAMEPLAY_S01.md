# TASK-004D.2 — Main Gameplay (S01) — Desktop & Mobile
16/12/2026 | v0.11 | Approved visual — Owner (16/12/2026). Chi tiết kỹ thuật/QA chưa nghiệm thu. Vai trò: Agent 03 UX/UI + Agent 04 Art.

## 1. Overview
| Hạng mục | Nội dung |
|---|---|
| Screen | S01 — Màn hình gameplay chính |
| Mục đích | Quan sát quán, tình trạng hoạt động, ví và kho; truy cập 5 nhóm thao tác P0 |
| Người chơi | Chủ plot; S01 chỉ view quản lý quán mình, không phải visit P1 |
| Entry | S00 load/starter grant một lần và settle trước khi hiển thị snapshot |
| Related | S02 Shop, S03 Build, S04 Inventory, S06 Menu, S07 Report; S09 trợ giúp theo flow |
| Nguồn visual | references/MAIN_GAMEPLAY_DESKTOP_CONCEPT.png, references/MAIN_GAMEPLAY_MOBILE_CONCEPT.png, references/GAME_UI_KIT_CASH_CONCEPT.png, references/VISUAL_MASTER_REFERENCE.png |
| Nguồn rule | docs/DECISIONS.md, MVP_SCOPE.md, ECONOMY_SPECIFICATION.md, ITEM_CATALOG.md, BUILDING_SYSTEM.md, docs/ux/SCREEN_INVENTORY.md, USER_FLOWS.md, UI_STATE_MATRIX.md |
| Phạm vi | Default view S01; trạng thái theo spec; chưa thiết kế high-fi từng panel hoặc sản xuất asset |

## 2. Design & data snapshot
Hướng đã thống nhất: Vietnamese Street Life, stylized 3D cartoon, tactile cream/green UI, tiền giấy giả tưởng **Tiền (Cash)**, Gold sau MVP. Owner đồng ý tiếp tục sau bản Cash; không suy diễn đã xác nhận từng thông số DS01–07 hay QA thiết bị. Art master cũ là cảm hứng, không copy các action ngoài scope.
- Khu đất starter 8×8 theo grid logic; 1 xe cà phê footprint 2×1, 2 ghế đỏ footprint 1×1; lối vào (0,0) nối điểm phục vụ và ghế. Cây/ghế công viên/đèn đường bên ngoài là cảnh không mua được, không chỉnh layout. Không yêu cầu asset production trong task này.
- Camera isometric cố định. Ảnh concept không phải tile-map, không suy ra count tile/footprint chính xác từ pixel. Dựng 2:1 projection, collision/path bằng grid data khi triển khai.
- Dữ liệu demo nhất quán desktop/mobile: quán hiển thị tên mẫu "Cà phê Nhỏ" (không thêm chỉnh tên); tiền 67, kho 40/120 (30 cà phê +10 sữa), trạng thái Đang mở. Ví dụ ledger minh họa hợp lệ về số học: 100 starter - 41×2 cà phê -14×1 sữa +7×5 đen +4×7 sữa =67; kho 41-11=30 cà phê, 14-4=10 sữa. Không phải cam kết số ly định kỳ/tốc độ đạt snapshot; đây không phải số mặc định lúc starter, không tự cấp stock/tiền. Giá và kết quả thực từ server.
- Visual khách ngồi cầm ly và người đi đường, chỉ minh họa giao dịch đã được xác nhận. Không lấy chuyển động để tạo tiền. Đồ vật thật/nominal labels trong ảnh minh họa không thêm chức năng.

## 3. UI structure
| Vùng | Desktop 1280×720 (reference) | Mobile 390×844 (reference) | Component |
|---|---|---|---|
| HUD | Góc trên trái: tên/status; góc trên phải: wallet/kho | 2 dòng gọn nếu cần: tên/status rồi wallet/kho; safe area | CMP-03,05,09 |
| World | Toàn màn, trung tâm plot; HUD không che entry | Fit toàn plot giữa vùng còn lại, cảnh nền crop hợp lý, không đổi camera | scene & actors |
| Toolbar | 5 nút ngang ở đáy, canh giữa | 5 cột ngang, label rõ có thể wrap 2 dòng, safe area | CMP-04 |
| Contextual panels | Khi chọn tool: panel phải, refit scene | Sheet dưới, maxHeight theo rule | CMP-10 |
| Dialog | Chỉ khi flow yêu cầu, trung tâm | margin 16, không phủ CTA bàn phím | CMP-11 |

Các kích thước chỉ là đề xuất theo RESPONSIVE_RULES; không lấy ảnh AI để đo hoặc cắt icon. HUD cao tối thiểu 56px, toolbar >=72px, touch target >=44px, safe areas. Desktop panel phải 360px tối đa 40vw; mobile sheet max 65dvh (build 35dvh, report/shop dài 90dvh); refit để plot/cell quan sát được. Không thêm camera pan/zoom/free rotate chưa duyệt. Không thêm thanh menu ngoài 5 tool ở P0. Default không tool selected, không panel. Focus, hover, pressed, selected theo UI kit; không tự động mở panel khi user chưa chọn.

## 4. Interaction contract
| Element | Trigger/condition | Immediate feedback và expected result | Failure / edge |
|---|---|---|---|
| Tên quán/status | Read-only | Hiển thị trạng thái từ snapshot; tên mẫu không hành động; không avatar/level/edit | Cũ: ghi dữ liệu chưa cập nhật; nếu chưa load skeleton |
| Wallet | Read-only, confirmed | icon tiền giấy + số nguyên vi-VN; accessible label "Số dư: 67 tiền" | Không nút + hoặc nạp, không display delta giả |
| Kho HUD | click/tap hoặc đọc count | S04, count confirmed/capacity; nếu cảnh báo dẫn S04 theo UX foundation | Lỗi load giữ count cũ có nhãn stale; không mua tự động |
| Xây dựng | Click/tap | chọn state nổi, mở S03, desktop side panel/mobile compact sheet; thao tác scene bằng flow build | Network offline disable mutation; giữ layout/preview theo spec |
| Mua sắm | Click/tap | S02 xem catalog (không mua tự động). Chọn SKU đi S03 preview, commit atomic khi xác nhận | Lock/giá/tồn theo server; thất bại không trừ tiền |
| Kho | Click/tap | S04 xem nguyên liệu, draft mua/bỏ, đi S05 hoặc S08 khi phù hợp | Chưa đủ tiền/full: chặn confirm, cảnh báo và lựa chọn hợp lệ |
| Menu | Click/tap | S06, giá hiện tại, draft và giờ đổi hiệu lực theo spec | Không auto-price, invalid giữ field draft |
| Báo cáo | Click/tap | S07 snapshot/server report, phân biệt doanh thu/COGS/gross profit/wallet và offline interval | Error retry, không fake zero/claim lần hai |
| Plot / NPC | Quan sát | Người đi bộ, barista, khách ngồi/nhận sản phẩm theo visual animation catalog | Không click để nhận tiền, không hành động NPC mới; build interactions chỉ S03 |
| Panel close/switch | Close / chọn tool khác | Đóng/mở đúng view, focus trở lại, bảo toàn confirmed state | Draft chưa commit xử lý như USER_FLOWS/DEVELOPER_HANDOFF; không hủy request đang gửi |

## 5. State matrix S01
| State | Display | Actions |
|---|---|---|
| Entry loading / settle | skeleton hoặc snapshot cũ đánh dấu stale, "Đang đồng bộ..." (copy đề xuất); không số tiền fake | mutation disabled khi chưa ready |
| Normal/Đang mở | wallet, kho, hoạt động minh họa confirmed | 5 tool usable nếu server ready |
| Hết sữa | chip vàng + chữ "Hết sữa"; vẫn bán cà phê đen khi có cà phê | kho mở S04; không dừng cả quán |
| Hết cà phê | warning + chữ; không món khả dụng | kho S04; recovery S08 nếu đạt điều kiện server |
| Pending settle/mutation | ghi rõ đang xử lý, dùng last confirmed, giữ trạng thái đang gửi; không dự đoán tăng ví | retry idempotent cùng request ID, không submit đôi |
| Mất mạng | snapshot cũ có nhãn stale, lỗi kết nối; no mutation | retry; không tự reset starter/ledger; vận hành backend theo spec |
| Stale version | refresh, giữ draft khi hợp lệ | reconfirm thay đổi, không trừ tiền trước commit |
| Reduced motion | pose tĩnh/thay chuyển động trang trí | không làm thay đổi economy |

Ảnh chỉ thể hiện default; states phải được thiết kế cụ thể D.3/D.4 khi cần, không xác nhận đã test thực tế. 

## 6. Acceptance / open questions
1. Cả hai viewport hiển thị cùng trạng thái và cùng 5 action; icon tiền giấy + số không dùng C/Gem/Gold/₫/USD.
2. Plot có 8×8 cells từ engine data, đúng 1 cart/2 stools starter và lối hợp lệ; không nhầm props cảnh là owned. Giữ plot quan sát được khi mở panel.
3. 320×568, 390×844, 844×390, 768×1024, 1280×720, 1440×900, zoom 200%: không overflow chữ/nhấp nhầm; touch >=44px, keyboard focus & safe area đúng. Kiểm thử này nằm ở D.4/implementation, chưa xảy ra.
4. Server confirmed wallet/stock; không mutate từ callback animation; stale/loading/error/pending có nhãn riêng; hết sữa không ngừng bán đen.
5. Tất cả action liên kết đúng S02/S03/S04/S06/S07; không P1 CTA trong P0. No energy/gold/level/quest/reward/chat/trading.
6. Khi chọn shop/build, không trừ tiền trước atomic commit; hủy preview giữ layout/tiền.
7. Icon asset tách lớp; render thật mới xác thực contrast/độ đọc chữ. Không dùng ảnh concept làm scene/atlas runtime.
8. Open: phông chữ/license, kích thước cuối cho 320px, tile scale/projection asset, scene safe framing khi sheet mở, implementation/engine chưa chốt. Không tự thêm cơ chế zoom hoặc camera control.

Handoff readiness: Ready with open questions cho visual review; **Not ready cho production**. Chưa có Figma, scene engine, sprites/rig, actual animation, responsive/browser QA. D.3 sẽ thiết kế panel và states sau Owner duyệt S01.
