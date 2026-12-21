# TASK-004D.3 — Gameplay Functional Screens (P0)
16/12/2026 | v0.12 — Approved visual/flow direction (Owner 16/12/2026) | Agent 03 UX/UI & Agent 04 Art

## 1. Context và source of truth
Owner duyệt Main Gameplay Desktop và Mobile, yêu cầu tiếp tục D.3 giữ style hình ảnh, UI Kit Cash, phạm vi MVP. D.2 S01 visual approved. Không suy diễn token/font/asset QA đã duyệt. D.3 thiết kế 5 màn quản lý và các overlay P0 S00/S05/S08/S09. P1 S10–12 giữ riêng, không thêm vào toolbar P0.
- Hình ảnh S01 và UI Kit Cash là reference hiện hành; desktop side panel/mobile bottom sheet như U02. Nguồn rules: docs/DECISIONS.md, ECONOMY_SPECIFICATION.md, ITEM_CATALOG.md, BUILDING_SYSTEM.md, MVP_SCOPE.md, docs/ux/SCREEN_INVENTORY.md, USER_FLOWS.md, UI_STATE_MATRIX.md. Không thay D-001–018, E01–08, U01–08.
- Artwork chỉ là mockup hi-fi. Chữ/số, footprint, icon, vị trí chính xác và component behavior phải theo đặc tả này khi dựng; không dùng ảnh board làm asset/runtime. Gold sau MVP. Không thêm timer energy/XP/quest/nạp/auto-restock, giao dịch người chơi, ngành khác.
- Tất cả ví dụ P0 bình thường cùng snapshot S01: 67 tiền, 30 cà phê + 10 sữa = 40/120. Đã bán 7 đen +4 sữa (11 ly) giá 5/7; nhập 41 cà phê &14 sữa lúc trước (96), vốn 100, doanh thu 63, giá vốn 26, lợi nhuận gộp 37, đầu tư 0, số dư 67. Đây là ledger minh họa nhất quán, không cam kết timing/tần suất hoặc số mặc định. Recovery exception dùng 0 tiền, 0 cà phê +120 sữa. 
- Readiness: Approved visual/UX; Not ready for production. Chưa Figma, engine, backend, art tách lớp, device QA. D.4 responsive/handoff đã chuẩn bị, xem ../handoff/DEVELOPER_HANDOFF_v0.12.md.

## 2. Shared layout và controls
Desktop 1280×720 reference: HUD và tool bar từ S01, panel phải 360px max 40vw, scene thu/refit plot không đổi góc. Mobile 390×844: bottom sheet với drag handle/close, max 65dvh, build ≤35dvh, shop/report dài ≤90dvh; giữ vùng scene, sticky footer và scroll body; tool bar có 5 nút hoặc panel có close để quay S01, không ẩn action không có đường quay. Tablet/horizontal theo RESPONSIVE_RULES. Kích thước đề xuất, target hit ≥44px, focus/escape, screen reader announcement, reduced motion, status text + icon; không dùng màu đơn độc. 
Các state: default/selected/disabled(reason)/pending/unknown/error/stale; chỉ data confirmed cập nhật HUD. Preview dự kiến ghi rõ. Disable command trùng trong pending; timeout kiểm tra/retry cùng request ID, không coi fail hoặc tự mutation mới; stale refresh và reconfirm. Đóng panel không hủy request đã gửi. D.4 kiểm định các viewport thực tế.

## 3. S02 — Mua sắm (Shop)
Reference: references/FUNCTION_SHOP_CONCEPT.png. Entry tool Mua sắm → panel. Purpose xem catalog, điều kiện, giá, footprint, giới hạn, xem thử trước mua. CMP-06/07/10.
| Thành phần | Nội dung/trigger | Expected & edge |
|---|---|---|
| Tiêu đề/close | Mua sắm, đóng | về S01; không commit. Nếu còn request đang pending, theo shared contract |
| Danh sách / filter | item cards, nhóm catalog nếu cần | scroll; card thumbnail cùng UI Kit, tên, kích thước, giá, sở hữu, lock/limit. Filter nhóm có sẵn, không thêm loại ngoài catalog |
| Ghế | 40, 1×1, 2/4 đã sở hữu (bao gồm 2 starter) | có thể chọn Đặt thử → S03 preview; chưa trừ 40 |
| Cây | 120, 1×1, chưa đủ tiền 53 | disable Đặt thử và lý do; không cash/Gold prompt |
| Máy nâng cấp | 120, 1×1, cần bán 20 ly (mẫu 11/20) | locked; khi unlock vẫn kiểm tiền |
| Các item khác | toàn bộ catalog trang trí/module | giá/footprint/unlock theo ITEM_CATALOG; cart starter không có mua lặp, ingredients qua kho; không bán lại |
Server catalog version/owned/unlocked authoritative; locked, max owned, insufficient là 3 state riêng; xem nguyên nhân theo điều kiện. Các item trang trí tối đa 4 bản tổng owned (đất+kho), module/upgrade theo entitlement nêu trong source, không suy luận max 4 cho mọi SKU. Giá card không bao gồm nội thất chưa đặt. Handoff: shop không có Buy trực tiếp. 

## 4. S03 — Xây dựng (Build Mode)
Reference: references/FUNCTION_BUILD_CONCEPT.png. Entry S02 chọn item hoặc S01 Xây dựng chọn đồ owned. CMP-02/12/13/11. 
| Tương tác | Điều kiện | Immediate feedback / result / error |
|---|---|---|
| Đặt thử | mới: catalog unlocked + còn quyền sở hữu, hoặc owned trong kho | ghost/ô footprint viền xanh lam + check hợp lệ local; đỏ + lý do invalid. Live layout giữ 1 cart +2 stools cho tới commit. Ví dụ ghế thứ 3 40 tiền, còn lại dự kiến 27, HUD 67 |
| Chọn/di chuyển | click hoặc touch tap/drag trong plot | vị trí snap theo grid logic 8×8, không pan/zoom mới; kiểm ngoài đất, overlap, path |
| Xoay | action Xoay 90° | đổi orientation footprint; kiểm lại, không charge; 1×1 có thể xoay ảnh tùy asset, giữ footprint |
| Xác nhận | local valid + đủ tiền + server ready | gửi command, pending; settle, server validate version/quyền/giá/tiền/unlock/footprint/path; commit atomic nếu hợp lệ; success S01 update confirmed |
| Di chuyển đồ đã sở hữu | chọn đồ trên đất | preview miễn phí, server commit; không kích hoạt mua lặp |
| Cất vào kho đồ | owned có thể cất; không cất sole cart hoặc ghế cuối nếu path requirement fail | confirm riêng; không hoàn tiền, giữ owned count; đặt lại miễn phí |
| Hủy/close | chưa gửi | clear preview, không mất tiền; giữ layout. Đang gửi không có cancel backend |
| Invalid/server rejection/stale | ngoài biên/overlap/path blocked/insufficient/locked/version | giữ layout cũ; nêu reason, disable confirm nếu local invalid; refresh/revalidate/reconfirm nếu server changed. Không giữ ghost mua nếu đã mất quyền |

Điểm vào (0,0), đường 4 hướng, ô trống kề cart phục vụ nối entry và ghế tiếp cận; floor layer không chặn, fence chặn; đồ theo footprint catalog. Hình không phải grid truth. Không tháo cart nếu service point duy nhất; không đổi điều kiện seat/service. NPC vẫn biểu diễn confirmed layout/sale. Compact inspector chỉ hiển thị item, giá dự kiến, lý do, rotate/hủy/xác nhận; chọn owned là luồng phụ của S03, không mở tính năng mới.

## 5. S04 — Kho nguyên liệu (Inventory) + S05 xác nhận
Reference: references/FUNCTION_INVENTORY_CONCEPT.png, references/FUNCTION_AUXILIARY_CONCEPT.png. Entry Kho HUD/tool → S04. CMP-08/09/10/17/11.
| Thành phần/action | Dữ liệu & hành vi | State |
|---|---|---|
| Shared capacity | 30+10=40/120, thanh chung | hiển thị số confirmed/capacity; không riêng mỗi item |
| Cà phê | 30 hiện có, đơn giá 2; draft số lượng ≥0 nguyên | +/-; ví dụ +10 →20 tiền |
| Sữa | 10 hiện có, đơn giá 1; draft ≥0 nguyên | +/-; ví dụ +5 →5 tiền |
| Dự toán | tổng 25; ví dự kiến 42; kho dự kiến 55/120 | read only; không đổi HUD. Tổng lượng mua ≤ remaining capacity, total ≤ wallet; server verify |
| Tiếp tục | draft valid và tổng >0, network ready | S05 confirm: số lượng, total 25, ví/kho sau nhập; chưa trừ |
| Hủy | S05 trước submit | đóng confirm, giữ draft S04, confirmed không đổi |
| Xác nhận nhập | S05 valid | settle + server validate; disable pending; success update snapshot (42, 55/120 nếu không có thay đổi xen kẽ); return S04/S01 theo flow, không giả success |
| Bỏ nguyên liệu | chọn loại/lượng trong confirmed inventory | dialog rõ “Không hoàn tiền”, confirm riêng, không tự bỏ. Nhập hàng là transaction khác (ngoại lệ recovery atomic) |
| Support | hết món sellable | dẫn S08 nếu eligible. Nếu ví ≥2 và kho đầy sữa, gợi ý bỏ đủ để mua coffee nhưng phải consent trước |

Full/insufficient/zero/invalid text + disabled; với draft muốn thêm vượt tiền/kho, disable cộng tương ứng hoặc giữ lỗi inline, không tự bớt item khác. Stale/reject → giữ draft, update projected totals, reconfirm. Mất mạng mutation unavailable, report old data stale. Không bán nguyên liệu, restock tự động, nạp tiền.

## 6. S06 — Menu & giá bán
Reference: references/FUNCTION_MENU_CONCEPT.png. Entry Menu, CMP-14/01/10.
| Card | Current | Editable | Constraints |
|---|---|---|---|
| Cà phê đen | 5; công thức 1 cà phê | draft 6 ví dụ | nguyên 3–8 |
| Cà phê sữa | 7; 1 cà phê +1 sữa | draft 7 | nguyên 4–10 |
Giá hiện tại không thay khi edit. Tính cầu dự kiến với công thức authority, không cam kết và không tạo sale: raw black 9.6×exp(-0.48×(6-5))≈5.94, milk 6.4×exp(0)=6.40; cap 12, scale≈0.972 → 5.78/6.22 ly/giờ theo làm tròn, tổng 12.0, không tính thiếu nguyên liệu/carry/đơn mất. Hiển thị label “Ước tính nhu cầu”, không gọi là doanh thu thật; có thể hiện ≈5,8 / ≈6,2 ly/giờ và ghi chú tồn kho ảnh hưởng.
Xác nhận giá chỉ enabled nếu changed, valid, server ready; settle + validate; sau response hiển thị Current/Pending và giờ hiệu lực chính xác từ server; draft trước submit không phải pending. Không auto-price, không tắt cả menu; black khả dụng khi có coffee, milk cần coffee+milk. Không thêm recipe/new SKU/discount.
Error: price bounds, integer, stale/network/reject, giữ giá current. Chưa có effective time thật trong concept, không tự sinh countdown; copy “Có hiệu lực từ giờ tiếp theo” là giải thích theo spec.

## 7. S07 — Báo cáo kinh doanh (Report)
Reference: references/FUNCTION_REPORT_CONCEPT.png. Entry Báo cáo hoặc sau resume settled server interval. CMP-15/16/19. Read-only, không claim tiền.
| Metric | snapshot ví dụ “Từ lúc mở quán” | Meaning |
|---|---:|---|
| Doanh thu | 63 | 7×5+4×7, doanh thu confirmed |
| Giá vốn (COGS) | 26 | 11×2+4×1, giá vốn theo lot thật, hỗ trợ 0 |
| Lợi nhuận gộp | 37 | 63−26, không trừ lần hai |
| Tiền nhập hàng | 96 | 41×2+14×1 |
| Đầu tư | 0 | Không mua đồ trong sample |
| Số dư | 67 | vốn 100+63−96−0, không đồng nhất lợi nhuận |
| Đã bán | 11 ly | 7 đen +4 sữa |
- Kỳ thực tế do server/flow trả, selector chưa chốt. Không hứa “hôm nay” hoặc “lợi nhuận ròng”. Snapshot “Từ lúc mở quán” đề xuất để review; resume hiển thị kỳ từ … đến … đã settle, số ly, stockout nếu có, last settled. Không bịa zero khi pending/error; báo lỗi/ retry, dữ liệu cũ có nhãn, settle 48h+ không cap, giới hạn stock.
- Nếu confirmed stockout có CTA Kho; kỳ không giao dịch ghi 0 chỉ từ snapshot server confirmed. Không chart/trend/percentage không có dữ liệu, không cash claim.
 
## 8. S08 — Hỗ trợ nguyên liệu (Recovery) / S00 / S09
Reference: references/FUNCTION_AUXILIARY_CONCEPT.png. Các dialog độc lập, không phải xuất hiện cùng lúc.
| Screen | Trigger/condition | Content + action | Result / failure |
|---|---|---|---|
| S08 | Không có món bán được, wallet <2, cooldown server eligible | “Nhận 5 cà phê”; nếu kho thiếu chỗ, hiển thị lượng sữa chính xác phải bỏ + no refund; ví dụ 0 tiền +120 sữa, bỏ 5 sữa để nhận 5 cà phê; CTA Hủy/Xác nhận | atomic discard đúng lượng + grant, success 5 coffee/115 milk, kho 120/120, ví 0 nếu không có xen kẽ; cancel unchanged. Nếu chỉ thiếu 2 chỗ thì bỏ 2, không mặc định 5 |
| S08 cooldown | chưa đủ 24h theo server | “Có thể nhận lại từ …” confirmed time; no pay, disable claim | Refresh/retry server; không reset clock |
| S00 | load/resume/grant once, settle | loader “Đang đồng bộ…” + no fake balance; lỗi “Mất kết nối” + Thử lại | chỉ chuyển S01/return summary sau confirmed; retry same ID grant; stale labeling |
| S09 | tutorial ngữ cảnh từ flow first session | callout “Bắt đầu bán hàng · Nhập nguyên liệu trong Kho.” nút Mở kho/Bỏ qua | Mở S04 hoặc dismiss, không forced buy, không thưởng, không claim; resume context theo UX đề xuất |

## 9. P1 — tách riêng, không đưa vào P0 mockups
P1 online MVP 1 vẫn giữ S10 Account (auth chính thức, phương thức TBD), S11 Hub (browse snapshot công khai + opt-in hide/publish của mình), S12 Visit (read-only, back Hub, không buy/build/edit; unavailable trả lỗi). Đây là IA/contract trước đó, chưa high-fi chi tiết vì identity/publish state/API chưa chốt; đánh dấu riêng cho phase sau P0 review, không xóa khỏi MVP. Không avatar/Gold/trading/chat mới.
 
## 10. Acceptance checklist (D.4 + implementation)
- S02 → S03 không charge; mua mới 40 chỉ khi server commit; hủy giữ 67 & 2 ghế; invalid blocks submit + reason; move/stash free/no refund, không phá service/seat path.
- S04 10/5 dự toán 25/42/55, confirmed vẫn 67/40. Không mua vượt kho/tiền, no negative/fraction, rejection/timeout giữ confirmed, retry same ID. Discard consent.
- S06 draft 6/7 không đổi current; chỉ pending sau server success; đúng next-hour boundary, integer bounds; estimate có caveat.
- S07 63−26=37 và 100+63−96=67. Confirmed interval/read-only; no fake trend, zero/stockout/error đúng state.
- S08 full milk case exact discard 5, no money grant, cooldown 24h theo server, no duplication.
- S00 settle/grant idempotent; S09 dismiss no buy; P1 access control enforce; no premium CTA.
- Desktop/mobile frame, safe area, focus, text readability, touch, keyboard, reduce-motion, full plot access during build; test viewports in RESPONSIVE_RULES. 
- User flow consistency and numerical data checked in design; production QA chưa chạy. 
- Unresolved: token/font/license, actual layout sizing, path validation and auth, API stack/period selector, actual server command envelope, assets/animation budget. Owner review trước D.4.

## Update v0.12
Owner đồng ý duyệt GF01–GF06 sau PDF. Không thay luật và thông số; các hạn chế artwork và trạng thái thiếu thể hiện được giữ trong FUNCTIONAL_VISUAL_QA.md. D.4 responsive và acceptance xem docs/handoff/.
