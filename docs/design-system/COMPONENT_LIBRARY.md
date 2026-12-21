# Component Library — review v0.8
Tên component là logical contract, không quy định framework. Quy tắc gameplay từ spec v0.5 không thay đổi. Label dưới đây đề xuất. Kích thước CSS px.

| Component | Anatomy / token | Variant / state | Trigger, điều kiện và kết quả |
|---|---|---|---|
| CMP-01 Button | label + icon tùy chọn, h≥44, pad 12/16, radius md | primary, secondary, quiet, destructive; hover, focus, pressed, disabled, loading | Tap/click/Enter khi hợp lệ; trạng thái pending ngăn submit lặp. Disabled kèm lý do gần nút; không tự tạo success. |
| CMP-02 IconButton | icon 24, target 44, accessible name | default/selected/disabled/focus | Xoay, đóng, tăng giảm; không icon vô nghĩa. |
| CMP-03 HUD | tên shop, status text, Coin, kho; nền surface | selling, stockout, pending, stale | Coin hiển thị confirmed wallet; stock warning mở S04; không CTA nạp. |
| CMP-04 Toolbar | 5 mục icon + label, 44 min target | default/selected/focus | Xây dựng S03, Mua sắm S02, Kho S04, Menu S06, Báo cáo S07; mở panel tương ứng, đóng không commit. |
| CMP-05 Status/Alert | icon + text + tint | info/success/warning/error | Lỗi inline cạnh action, thông báo pending; CTA retry/open kho chỉ khi có ý nghĩa. |
| CMP-06 ItemCard | thumbnail, tên, giá, footprint, owned/unlock | available, locked, insufficient, owned max | Chọn vật phẩm hợp lệ → preview S03; chưa trừ Coin. Hiển thị điều kiện còn thiếu; re-place từ đồ sở hữu miễn phí. |
| CMP-07 CategoryTabs | focusable tabs, selected underline | selected/unselected | Filter catalog theo nhóm hiện có; không tạo mục mới. |
| CMP-08 QuantityStepper | − / integer / +, mỗi nút 44 | min/max/invalid/disabled | Cập nhật draft, giới hạn bằng sức chứa và số dư; validate lại server ở confirm. |
| CMP-09 CapacityBar | số dùng/tổng + progress, phần draft riêng | empty/normal/full | Value từ confirmed hoặc dự kiến có nhãn; không tự làm tròn capacity vượt max. |
| CMP-10 Panel/Sheet | title, close, scroll body, sticky footer | desktop right, mobile bottom/full | Chọn tool; giữ scene; đóng/cancel không commit; focus restore. Dialog trên sheet chỉ dùng xác nhận. |
| CMP-11 ConfirmDialog | summary, hậu quả, cancel, CTA | buy, discard, recovery, pending, error | Xác nhận tác vụ và amount cụ thể; giữ draft khi thất bại. Bỏ hàng không refund, không tự xóa. |
| CMP-12 PlacementGhost | footprint, rotate, validity icon/text | valid geometry / invalid / server pending | Di chuyển/xoay 90°; xác nhận chỉ nếu local checks pass; server kiểm quyền, đường, giá và version. Hủy free. |
| CMP-13 BuildInspector | tên, footprint, cost/owned, rotate/move/stash, confirm/cancel | buy, owned, blocked | Không rời scene; stash no refund, không cất xe cuối; success cập nhật layout confirmed. |
| CMP-14 PriceField | recipe, current price, draft, estimate, effective time | idle, invalid, pending | Giá nguyên đen 3–8, sữa 4–10; confirm, server áp dụng next hour. Không auto-price. |
| CMP-15 ReportMetric | label, value, period, unit | confirmed/zero/stale/pending | Doanh thu, COGS, gross profit, nhập hàng, đầu tư, ví, sales; số 0 chỉ nếu server xác nhận. |
| CMP-16 ReportSection | interval, metrics, stockout text, next action | return/no sale/error | S07 đọc tóm tắt offline, next S04 hoặc S01; không nút claim Coin lần hai. |
| CMP-17 RecoveryCard | eligibility, amount, exact discard, cooldown | eligible, cooldown, ineligible | 5 cà phê nếu đủ điều kiện; confirm discard đủ chỗ; không cấp tiền trực tiếp, không nạp. |
| CMP-18 TutorialCallout | một hướng dẫn, CTA hoặc bỏ qua | current/dismissed | S09 dẫn tới kho, dùng confirmed progress, không thưởng giả. |
| CMP-19 Loading/Empty | skeleton + label, empty reason | loading/empty/error | Dữ liệu cũ gắn stale; retry nếu lỗi. Mutations disabled nếu offline. |
| CMP-20 ShopSnapshot (P1) | tên shop, thumbnail, status, view | public/private/missing | Hub → S12 read-only; ẩn công khai theo spec, không sửa/mua tài sản người khác. |
| CMP-21 AccountForm (P1) | field, error, submit | loading/invalid/expired | Auth method và field TBD TASK-006; không thiết kế OTP/password rules khi chưa xác định. |

## Quy ước state
- Hover chỉ pointer có hover; focus luôn hiển thị; disabled không chỉ mờ opacity. Pending giữ chiều rộng nút, label “Đang xử lý…”. Không chấp nhận thao tác mới cùng mutation tới khi kết quả đã rõ.
- Dùng aria-label cho icon-only; aria-live polite cho kết quả non-critical, alert cho lỗi quan trọng; không spam thông báo mỗi NPC.
- Các component lặp dùng cùng contract, không tạo thêm variant riêng chỉ vì tên ngành khác. P0 không hiển thị P1 placeholder như nút khóa mua.
- QA: tab keyboard, kích thước touch, tên dài có dấu, 0/100/100.000 Coin, error/timeout, draft không commit khi đóng.


## Delta v0.9 (ưu tiên hơn ghi chú lịch sử nếu mâu thuẫn)
Owner yêu cầu UI element đồng bộ concept và Simple NPC Animation. Review HF01–HF06 cùng chi tiết DS chưa duyệt. Tham chiếu docs/high-fidelity/GAME_UI_KIT.md, docs/art/NPC_ANIMATION_CATALOG.md và docs/art/ANIMATION_HANDOFF.md. Giữ nguyên token base, component contract và luật chơi. Không production asset hay animation phức tạp trong MVP. TASK-004D.1 đã mở để review; D.2 chờ duyệt.
