# Owner GitHub push authorization — 22/12/2026
Owner explicitly asks “push lên github cho tôi”, followed by “tiếp tục cho tôi đi”. Authorizes publishing current v0.32.1 source/docs/QA to existing main while preserving Owner remote additions/history. Existing Pages workflow automatically triggers on main push and is retained unchanged. This does not grant UI/device/release acceptance or new gameplay/backend scope. Source commits cc02335 and 810dbfe capture implementation and safe upstream merge; original local checkpoint ZIPs remain ignored.

---

# Owner white foreground/shadow clarification — 22/12/2026 / TASK-007M.1A
Owner explicitly clarified “Vẫn giữ màu trắng cho label, icon ... nền xanh ... áp dụng các shadow”. This supersedes the dark-fill draft. Retain white text/glyphs; add dark green text edge/depth shadows, wallet-plus drop-shadow/backing and small raster icon shadow. Preserve background, source pixels, layout/actions/ART_LOCK and economy/save. Original V3.2 source references stay unchanged. v0.32.1 remains a visual/device review candidate, not inferred Owner acceptance or release.

---

# Owner UI kit integration request — 22/12/2026 / TASK-007M.1
Owner yêu cầu “trên github ... bổ sung file ... UI kit ... lên xem và làm bộ UI kit”, sau đó yêu cầu tiếp tục hoàn tất. Cho phép đọc/nhập 2 reference UI Kit V3.2 ở commit 734ae74f18f699aac85f673ba882497006751f96 và triển khai lớp giao diện sáng theo brief; không suy diễn phê duyệt bản tích hợp hay release. Giữ current v0.31.2, không ghi đè bởi remote v0.31.0 hoặc demo v0.29.

Gold trong task này chỉ hiển thị 0/inactive và giải thích chưa hỗ trợ nhận/nạp, không thêm ledger/save field/currency source/payment. Không tạo giả Player Level/EXP, Store Level/profile hoặc logic nâng cấp 007L; ghi dependency riêng. CSS gold bars lấy từ reference, Cash giữ ảnh approved hiện hành. ART_LOCK, NPC/motion, Economy/save/API và MVP không thay. 007M.2/007M.3 chưa được mở bởi task này. Không push/deploy; chờ Owner review UI/thiết bị thật. Nguồn/hash: qa/frontend_v032/source_provenance.json; mapping/diff: INTEGRATION_AUDIT.md.

---

# Owner animation correction — 22/12/2026 / TASK-007K.2
Owner báo khách có cảm giác đi ngang, yêu cầu sửa chuyển động tự nhiên. Phạm vi cho phép: sửa selection/orientation và pause khi nhường đường, dùng lại art 4 hướng và gait đã duyệt; không tạo/sửa identity, ảnh hoặc module walk nguồn. Adapter carry/hold thay front-only carry bằng directional idle+existing rig và ly approved neo bàn tay. Receive/seated giữ nguyên. Đây là bản sửa review v0.31.2, không suy diễn Owner đã duyệt cảm quan hoặc mở gameplay/BE mới. Owner yêu cầu bỏ qua GitHub; không thực hiện publication/deployment.

---

# Owner review — 22/12/2026 / TASK-007K.1
- Owner ghi “1. Duyệt”, “4. Duyệt”; giữ nguyên hai phần đã duyệt. Không có tên checklist trong tin nhắn nên không tự gán phê duyệt rộng hơn hay xác nhận release/device.
- Owner cho phép bỏ xác nhận hai bước khi đặt đồ: chọn phương án kéo thả vật dụng sở hữu tự lưu khi hợp lệ; đặt bằng tọa độ có một nút. Giữ xác nhận giao dịch mua/nhập hàng/bỏ/reset như cũ.
- Owner yêu cầu kiểm tra tỷ lệ khách ngồi: điều chỉnh hiển thị pose ngồi gốc ×1.30, không sửa source art/ART_LOCK/animation. Candidate cần review cảm quan/contact trên thiết bị.
- Owner báo mobile kéo map làm element dịch chuyển, thiếu mượt, tràn khung: giới hạn sửa input/render/cache/responsive. Không đổi Economy, save schema, gateway hoặc mở gameplay mới.

---

# Owner phê duyệt hình ảnh — 18/12/2026 / TASK-007K

**Approved:** Owner xác nhận trực tiếp “Owner đã phê duyệt bộ hình ảnh TASK-007K của dự án UpMart.” Phê duyệt 14 sprite vật dụng: cart, stool, machine, storage, kiosk, shop, table, plant, lamp, sign, floor, fence, bench, canopy; 5 sprite sản phẩm/nguyên liệu/Cash: coffee, milk, coffee_black, coffee_milk, cash. Nguồn UPMART_TASK007K_ASSET_HANDOFF.zip; source SHA-256: 254e943a9cddf080ebcdd0758e735ae9aa875a6e3a51eda2a80675f1ffe74a5c. Bản ghi ID/hash: assets/task007k/OWNER_APPROVAL_2026-12-18.json và manifest.json.

Owner cho phép tích hợp vào **frontend hiện tại**, giữ TASK-007H và các sửa UI/kéo vật dụng v0.30.1, không ghi đè bằng v0.29. Hình ảnh TASK-007K đã duyệt; **bản tích hợp v0.31 vẫn chờ Owner review trên target**, không suy diễn release/device approval. 56 chỉ số xoay dùng front/mirror theo handoff khi thiếu mặt sau, không phải 56 hình góc nhìn riêng. Không đổi D/E/U/V, economy/MVP; ART_LOCK.md/json và 37 file gốc nguyên vẹn. Không mở backend/auth/hosting/payment hoặc task tiếp theo.

---

# Owner task request — 18/12/2026 / TASK-007H
Owner requests customer orders based on confirmed black/milk sales, automated serving, seating/takeaway, seller preparation/handoff, stockout/restock UX and decorative public service for a v0.30 review candidate. Preserve D/E/U/V, core economy, save and ART_LOCK; no approval of new identity, release or online scope. H01 requires approved starter and no extra money: v0.29.3 helper is no longer invoked for new saves; existing edited balance is preserved. Task delivered for review, not final acceptance.

---

# Change request — v0.29 / 17/12/2026
- F06-A Owner yêu cầu bà chủ nhỏ lại; trial width 21% từ 28%, cùng nhân vật/góc quầy.
- F06-B Owner bỏ nhận tiền/đếm tiền, chỉ cười, đưa hàng, nói “Cảm ơn quý khách!” khi mua thành công.
- F06-C Owner yêu cầu audio; trial ambience + effect + giọng Việt cục bộ/fallback offline; mute trong HUD và shop, lưu preference. Chưa chốt chất lượng voice hoặc nhạc nền.
- Chờ Owner review, không sửa D/E/U/V.

# Change request — v0.28 / 17/12/2026
- F05-A Owner: góc nhìn trực diện từ khách, bà chủ có animation thanh toán và trao hàng; cấm tư thế chắp tay (hình 4 dãy 1).
- F05-B Owner: cửa hàng tạp hóa/vật dụng, không bố trí bàn ăn, ghế ngồi và ống đũa ở phía khách; giữ hàng hóa để bán.
- F05-C Owner: thay nền blur bằng cỏ hoặc ô đất. Trial cỏ, lối đi lát, 6 nền công cộng trang trí; chỉ plot 8×8 xây được. Mua đất/mở rộng ownership chưa duyệt hoặc triển khai.
- Chờ Owner review trực quan; không ghi đè D/E/U/V.

# Change request — v0.27 / 17/12/2026
- F04-A Owner yêu cầu bỏ tiệm vật dụng outdoor, chuyển Mua sắm vào nội thất full-screen có bà chủ và kệ hàng; list giá/qty/mua bên phải, exit trái. Mobile list dưới (responsive proposal). Chờ duyệt visual.
- F04-B Owner yêu cầu mua số lượng; trial mua vào kho xây dựng và đặt miễn phí (cùng price/limit/prerequisite và ownership-based upgrades). Không overwrite D/E/U/V.
- F04-C Owner yêu cầu quán chính đông khách hơn: trial 6/5 customer target, FIFO service và confirmed sale tokens; auto demo bật mặc định khi có stock. Không sửa tham số economy hoặc giả doanh thu; pending visual/clock review.

# Change request record — 17/12/2026 / v0.26
- F03-A: Owner yêu cầu bản đồ khám phá rộng hơn, tăng NPC/quán; thử 41/35 actor toàn map, 10 quán công cộng. Densities/visual pending review.
- F03-B: Owner yêu cầu NPC mua, chờ, nhận; simple service phase và bóng đổ mềm. Original NPC/walk/ART_LOCK nguyên.
- F03-C: Owner yêu cầu thu hoạch Cash bằng marker trên quán + tiền bay HUD; đề xuất tiền chờ thu không tiêu ngay, collection không tăng tổng tiền. Cần duyệt delay spendability và test player thực tế; D/E cũ không overwrite.
- F03-D: Owner yêu cầu shop screen/tiệm vật dụng; dùng catalog đã có, không thêm loại hàng gameplay. Design mới chờ Owner.

# Owner review — 17/12/2026 · v0.25
| ID | Quyết định | Trạng thái |
|---|---|---|
| FE-01 | Gameplay full viewport, floating UI, thêm hàng quán NPC Việt Nam và tăng mật độ cảnh quan; chủ quán khác khách, đa dạng NPC giữ style duyệt | Owner approved requirement |
| FE-02 | Normal gameplay desktop 18–20 NPC, mobile 14–16 NPC, gồm chủ quán/khách/người qua đường | Owner approved requirement |
| PROC-03 | Thực hiện trực tiếp trong phiên này, chưa dùng Codex | Owner approved |
Đây là yêu cầu thay đổi presentation, không thay luật, MVP hay ART_LOCK. 4 stall và thiết kế 13 identity là phương án thực thi để Owner review; chưa art approval. Các quyết định D/E/U/V và PROC-01–02 không đổi.

---

# Owner review — 17/12/2026 / v0.24

| ID | Quyết định | Trạng thái |
|---|---|---|
| PROC-02 | Duyệt visual Giai đoạn 4 v0.23; chuyển Stage 5 FE-first, tách gateway để khi có BE không phải xây lại UI/render | Owner approved |

Visual approval không đồng nghĩa production scale/rotation/rights hoặc release. React+TS+Vite candidate thực hiện, không tự duyệt hạ tầng/giá/deploy. D/E/U/V giữ nguyên.

---

# Quyết định quy trình mới — 17/12/2026

| ID | Quyết định | Trạng thái |
|---|---|---|
| PROC-01 | Chốt Giai đoạn 4 trước; Frontend Stage 5 hoàn thiện trước, có demo GitHub hoặc Vercel; BE/DB/Auth/Hosting chỉ đề xuất tiết kiệm, đủ dùng trước khi duyệt triển khai; QA & Security tổng thể sau khi hoàn tất các phần trên | Owner approved 17/12/2026 |

Không phải phê duyệt art v0.23, React/nhà cung cấp, ngân sách, deploy hoặc release. D-001–018, E01–08, U01–08, V10 nguyên trạng.

---

# Decision Log — trạng thái hiện hành v0.18.1
Không cấp ID mới cho các quyết định cũ, không thay đổi D/E/U. Nguồn: Owner reviews được lưu nguyên văn/tổng hợp trong docs/history/DECISIONS_through_v0.18.1.md. Status trong tài liệu lịch sử không phải hiện hành. Chỉ Owner thay đổi quyết định.
## D-001 đến D-006 — Approved
| ID | Quyết định | Trạng thái |
|---|---|---|
| D-001 | AI hybrid nhiều nền tảng | Approved |
| D-002 | Git repository và tài liệu chung | Approved |
| D-003 | Shared Hub + Private Plot | Approved |
| D-004 | Hybrid operation A3 | Approved |
| D-005 | Isometric 2.5D B1 | Approved |
| D-006 | Web và Mobile | Approved |
## D-007 đến D-018 — Approved
| ID | Hạng mục | Quyết định |
|---|---|---|
| D-007 | Trải nghiệm | Sáng tạo + kinh doanh + cộng đồng |
| D-008 | Ngành nghề | Cà phê ưu tiên MVP 1; các ngành đã đề xuất là roadmap |
| D-009 | Khởi đầu | Đất nhỏ, xe nước đơn giản, vài ghế; tự xây cửa hàng bằng tiền bán hàng |
| D-010 | Xây dựng | Grid, camera cố định, bố trí và nâng cấp theo đề xuất |
| D-011 | Vận hành | Chủ quyết định; NPC đi lại, ghé mua; chế biến và phục vụ tự động; mở rộng automation sau MVP 1 |
| D-012 | Khách | NPC trước; tiêu dùng giữa người chơi là tầm nhìn dài hạn, chưa triển khai |
| D-013 | Tiền tệ | Coin từ bán hàng; Gem mua bằng tiền thật, mua vật phẩm hoặc đổi Coin; không gây bất lợi cho người không nạp |
| D-014 | Offline | Hoạt động 24/24, chỉ tự dừng khi hết nguyên liệu; không cap thời gian |
| D-015 | Phục hồi | Có thua lỗ nhưng có đường phục hồi |
| D-016 | Cộng đồng | Hub và tham quan P1; các tính năng xã hội khác theo roadmap |
| D-017 | Tiến trình | Thành tựu kinh doanh và điều kiện tài chính |
| D-018 | MVP | P0 trước P1, responsive web trước; web và mobile là đích |
D-014 thay mọi đề xuất offline cap; D-013 chỉ định hướng, chưa duyệt tỷ giá hoặc thanh toán; D-012 không duyệt trading/cash-out.
## E01–E08 — Approved for trial, không phải giá phát hành
| ID | Quyết định thử nghiệm |
|---|---|
| E01 | Vốn khởi nghiệp 100 |
| E02 | Giá nguyên liệu cà phê 2, sữa 1 |
| E03 | Giá bán cơ sở 5/7 |
| E04 | Nhu cầu theo giá |
| E05 | Kho chung 120 |
| E06 | Phục hồi 5 cà phê khi đủ điều kiện, cooldown 24h |
| E07 | Không phí vận hành định kỳ |
| E08 | Tiếp tục cân bằng tiến trình |
Các giá trị v0.4 design baseline trong ECONOMY_SPECIFICATION, ITEM_CATALOG, BUILDING_SYSTEM là thử nghiệm; không xem là giải quyết cân bằng dài hạn.
## U01–U08 — Approved thiết kế
| ID | Nội dung |
|---|---|
| U01 | HUD + 5 tools |
| U02 | Desktop side panel/mobile bottom sheet |
| U03 | Onboarding tùy ngữ cảnh |
| U04 | Grid preview/rotate/move/confirm |
| U05 | Inventory/recovery có xác nhận |
| U06 | Giá, demand estimate, hiệu lực |
| U07 | Revenue, profit, cost, balance, offline report |
| U08 | Account/hub/visit P1 |
## V01–V07 — Art direction và đề xuất kỹ thuật
| ID | Nội dung | Trạng thái |
|---|---|---|
| V01 | Vietnamese Street Life | Approved |
| V02 | Be Vietnam Pro và hierarchy | Proposed DS02 |
| V03 | NPC Cartoon Character, concept Stylized 3D Cartoon Character | Approved về hướng hình ảnh |
| V04 | UI hiện đại tối giản kiểu Việt; mật độ và component | Proposed DS03–DS05 |
| V05 | Warm Natural Vietnamese palette với semantic colors | Proposed DS01 |
| V06 | Isometric 2.5D, fixed camera (D-005/D-010); tỷ lệ tile 2:1/128×64 thử nghiệm | Approved hướng camera; technical trial DS06 |
| V07 | Concept đã duyệt làm visual master reference | Approved về thẩm mỹ |
## V08–V10
| ID | Nội dung | Trạng thái |
|---|---|---|
| V08 | Button/icon/wrapper/card đồng bộ concept | Approved direction |
| V09 | Simple NPC Animation (đi, nhận, biểu cảm cơ bản), không animation phức tạp MVP | Approved direction |
| V10 | Cash tiền giấy hư cấu, Gold thay Gem sau MVP; chỉ hiển thị, không đổi logic hoặc scope | Approved direction |
## Các review sau đó
- D.1 hướng UI Kit Cash được chấp nhận; D.2 Main Gameplay Desktop/Mobile MG01/MG02 visual approved; MG03–05 thuộc hướng tổng thể, không runtime. D.3 GF01–06 visual/flow approved; D.4 RH01–06 design handoff approved. DS/HF chi tiết không suy diễn approved riêng.
- TASK-005A AT01–06 visual pilot approved; AC05 riêng **đèn LED Việt Nam** visual approved; ghế nhựa 1.20, bench 1.45 display scale approved. AC/TC/CD kỹ thuật tổng thể chưa duyệt.
- TASK-006B: Owner phản ánh NPC lướt; v0.18 proxy thay ngoại hình ngoài yêu cầu, Owner yêu cầu “trả lại hình ảnh nhân vật cũ cho tôi”. v0.18.1 khôi phục đúng sprites v0.17; **không tự ý thay hình ảnh đã duyệt**. Proxy chỉ lưu lịch sử. M01–M04 chưa duyệt.
- Checkpoint consolidation: Owner yêu cầu đóng gói để khôi phục ngữ cảnh; chỉ tổ chức tài liệu, không cấp phê duyệt gameplay/economy/visual bổ sung.
- Chưa phê duyệt riêng stack production, license thương mại, release, P1 hoặc thanh toán. Human Owner duyệt trước khi qua gate. Xem ART_LOCK.md.

## Review ngày 17/12/2026 — v0.18.3
- Owner: “ok duyệt tiếp tục đi”, đính kèm playable v0.18.3. Ghi nhận duyệt animation đi bộ v0.18.3 và dùng làm baseline playable cho công việc kế tiếp. Không suy diễn duyệt từng mục carry/seat/contact, M01–M04, nghiệm thu thiết bị, release, stack, 005C hoặc P1. Không thay D-001–018, E01–08, U01–08, V01–10; ART_LOCK nguyên vẹn.

## Ghi nhận evidence 17/12/2026 — không phải quyết định mới
- Owner gửi report v0.20 QA với 12/12 status manual pass; tích cực trên viewport 1680×938, 15s RAF ~60/s. Ghi nguyên evidence, không suy diễn phê duyệt release, mobile, stack hay P1. D/E/U/V, ART_LOCK và approval walk v0.18.3 giữ nguyên.
- 006C.3 online design draft OD01–05 **proposed, not approved**. Không cấp D/E/U/V mới; xem ONLINE_ARCHITECTURE_PREP_v0.21.md.

## Evidence/authorization 17/12/2026 — v0.22
- Owner xác nhận mobile “đã sử dụng trên điện thoại, đã đạt”, yêu cầu chủ động hoàn thành 006C. Ghi nhận mobile review pass tổng quan, không suy diễn từng case hay release. 191 auto test groups/fixtures pass.
- Stack đề xuất/budget và 007A brief chưa duyệt provider/purchase/production hoặc triển khai P1. Không thêm D/E/U/V, ART_LOCK giữ nguyên.
