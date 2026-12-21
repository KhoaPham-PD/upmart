# Interaction States & UI copy — review
Tham chiếu ../ux/UI_STATE_MATRIX.md, ../ux/USER_FLOWS.md và ../ECONOMY_SPECIFICATION.md. Nội dung copy dưới đây là đề xuất, không tạo API code mới.

| State/condition | Hành vi | Copy đề xuất / action |
|---|---|---|
| Initial load/settle | skeleton HUD và loader, không hiển thị Coin giả | “Đang đồng bộ kết quả kinh doanh…” |
| Confirmed selling | status + icon, confirmed figures | “Đang kinh doanh” |
| Coffee exhausted | không bán, dẫn tới kho | “Hết cà phê · Nhập nguyên liệu” |
| Milk exhausted | vẫn bán đen khi còn cà phê | “Hết sữa · Vẫn bán cà phê đen” |
| Stock full | disable lượng mua vượt kho | “Kho đã đầy” + mua/bỏ có xác nhận |
| Insufficient Coin | disable xác nhận nếu draft không đủ, số thiếu tính theo confirmed | “Thiếu … Coin” |
| Locked / max owned | nêu mốc bán, yêu cầu trước hoặc giới hạn sở hữu | “Cần bán … ly” hoặc “Đã đạt giới hạn” |
| Placement blocked | ghost viền + icon lỗi; giữ preview | “Ngoài khu đất” / “Vị trí bị chồng” / “Chặn lối đi” |
| Placement passes local | dấu check nhưng không hứa thành công | “Vị trí hợp lệ · Chờ xác nhận” |
| Pending command | lock submit; giữ dữ liệu lần cuối | “Đang xử lý…” |
| Timeout / connection lost | không suy diễn fail; query/retry cùng request ID khi online | “Chưa nhận được kết quả. Thử kiểm tra lại.” |
| STALE_VERSION | refresh; giữ draft nếu phù hợp; yêu cầu confirm lại | “Dữ liệu đã thay đổi. Vui lòng kiểm tra lại.” |
| Server rejected | old layout/confirmed balances giữ nguyên; show actionable reason | “Chưa thể hoàn tất. Kiểm tra lại.” |
| Price pending | hiển thị cả giá hiện tại / mới + mốc giờ server | “Áp dụng từ …” |
| Offline report | kỳ quan sát và số bán confirmed; nếu lỗi không ghi 0 | “Kết quả từ … đến …” |
| Recovery eligible | 5 cà phê, lượng sữa bỏ nếu cần, consent | “Nhận 5 cà phê” |
| Cooldown | thời điểm server, không pay CTA | “Có thể nhận lại từ …” |
| P1 auth/visit | hết phiên đăng nhập lại, private/unavailable back Hub | “Không thể xem cửa hàng này” |
| Empty | reason + relevant action, no filler | “Chưa có giao dịch trong kỳ” |

Mutation flow: draft → validation local → explicit confirmation → pending → committed or error/unknown → confirmed refresh; never optimistic wallet. Dismissing panel is not cancellation of in-flight write; surface ongoing status elsewhere. No fake “sale” from animation. 
Accessibility: status text+icon, focus not obscured, focus return, keyboard trap for modal, reduced motion, plain VI copy. Không khẳng định accessibility đã đạt trước kiểm thử implementation.
