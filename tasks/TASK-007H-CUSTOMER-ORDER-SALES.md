# TASK-007H — Customer, Seller & Sales Gameplay

## 1. Vai trò và ngữ cảnh

Đảm nhiệm vai trò Agent 05 — Frontend Developer của dự án UpMart.

Tiếp tục phát triển từ mã nguồn hiện tại, sử dụng React, TypeScript và Vite.

Đọc AGENTS.md, GAME_PROJECT_CONTEXT.md, SESSION_HANDOFF.md, docs/DECISIONS.md, docs/PROJECT_STATUS.md, Game Design Document, Economy Specification và ART_LOCK trước khi triển khai.

Kiểm tra trạng thái mã nguồn hiện tại để tránh thực hiện lại những chức năng đã hoàn thành.

## 2. Mục tiêu

Hoàn thiện vòng lặp kinh doanh của MVP 1:

Nhập nguyên liệu → Khách đến quán → Xếp hàng → Gọi món → Nhân viên pha chế → Giao sản phẩm → Khách ngồi uống hoặc mang đi → Thu hoạch tiền → Tiếp tục kinh doanh.

Người chơi đóng vai trò chủ cửa hàng. Quá trình pha chế và phục vụ được tự động hóa.

## 3. Các yêu cầu cần thực hiện

### H01 — Khởi đầu kinh doanh

- Khi kho trống, hiển thị hướng dẫn nhập nguyên liệu dễ hiểu.
- Có action mở trực tiếp giao diện nhập nguyên liệu hiện có.
- Khi đủ nguyên liệu, quán tự động hoạt động.
- Không yêu cầu người chơi sử dụng nút tăng giờ demo để bắt đầu bán hàng.
- Giữ nguyên vốn khởi nghiệp và tồn kho ban đầu đã duyệt.
- Không tự ý tặng thêm tiền hoặc nguyên liệu.

### H02 — Hiển thị Customer Order

NPC khi gọi món cần có Order Bubble trên đầu nhân vật.

Hiển thị:
- Icon sản phẩm.
- Tên sản phẩm.
- Số lượng.
- Giá bán tương ứng với giao dịch.

Sản phẩm trong MVP:
- Cà phê đen.
- Cà phê sữa.

Order Bubble phải:
- Đồng bộ phong cách UI Kit hiện tại.
- Di chuyển theo NPC khi camera thay đổi.
- Không che khuất HUD.
- Biến mất khi nhận hàng hoặc không thể phục vụ.
- Hiển thị đúng sản phẩm được giao dịch, không tạo order giả.

### H03 — Customer Behavior

Hoàn thiện các trạng thái NPC:

1. Walking — Đi đến quán.
2. Queue — Xếp hàng.
3. Ordering — Gọi món.
4. Waiting — Chờ pha chế.
5. Receiving — Nhận sản phẩm.
6. Walking to Seat — Di chuyển đến ghế.
7. Drinking — Ngồi uống cà phê.
8. Leaving — Rời đi.
9. Unavailable — Không thể phục vụ.

Yêu cầu:
- NPC xếp hàng lần lượt.
- Không đứng chồng lên nhau.
- Không đi xuyên quầy hoặc vật thể.
- Không mắc kẹt vô thời hạn.
- Không bị trượt hoặc lướt khi di chuyển.
- Khách thực sự được phục vụ cần nhận đúng sản phẩm.

### H04 — Sales & Economy Integration

Đồng bộ NPC với Economy Core và GameGateway hiện tại.

- Giữ nguyên công thức nhu cầu, giá bán và giá vốn đã duyệt.
- Giữ nguyên cơ chế settlement theo giờ giả lập hiện có.
- Sử dụng dữ liệu giao dịch đã xác nhận để xác định loại sản phẩm và số lượng phục vụ.
- Có thể sử dụng chênh lệch report.black và report.milk giữa các snapshot đã xác nhận.
- Không phát sinh doanh thu chỉ vì NPC chạy animation.
- Không trừ nguyên liệu hoặc cộng doanh thu lần thứ hai khi phát animation.
- Không phát lại giao dịch cũ sau reload, reset hoặc catch-up.
- Tiền bán hàng được tích lũy vào tiền chờ thu.
- Giữ biểu tượng thu hoạch tiền phía trên cửa hàng.
- Giữ animation tiền chạy từ cửa hàng lên ví khi người chơi thu hoạch.
- Đảm bảo thu hoạch tiền đúng một lần.

Không thay đổi luật kinh tế hoặc kiến trúc dữ liệu hiện có ngoài phạm vi cần thiết.

### H05 — Xử lý hết nguyên liệu

Xử lý các trường hợp:

- Đủ cà phê và sữa: có thể phục vụ cả hai sản phẩm.
- Còn cà phê nhưng hết sữa: vẫn phục vụ cà phê đen.
- Hết cà phê: không thể phục vụ cả hai sản phẩm.
- Kho đầy: không cho nhập vượt sức chứa.
- Không đủ nguyên liệu: thông báo rõ ràng, khách rời đi hợp lý.
- Khi nhập thêm nguyên liệu: tự động khôi phục hoạt động.

Không để khách đứng chờ mãi tại quầy khi cửa hàng hết nguyên liệu.

### H06 — NPC Seating & Drinking

Sau khi nhận sản phẩm, NPC có thể:
- Uống tại chỗ.
- Mua mang đi.

Nếu uống tại chỗ:
1. Tìm ghế trống có đường đi hợp lệ.
2. Giữ vị trí ghế.
3. Di chuyển đến ghế.
4. Xoay đúng hướng.
5. Ngồi xuống.
6. Cầm ly và thực hiện động tác uống nhẹ nhàng.
7. Đứng dậy.
8. Giải phóng vị trí ghế.
9. Rời đi.

Yêu cầu:
- Mỗi vị trí ngồi chỉ có một NPC sử dụng tại cùng thời điểm.
- Hỗ trợ nhiều NPC ngồi trên các ghế khác nhau.
- Sử dụng cả ghế khởi tạo và ghế được người chơi xây thêm.
- Không ngồi xuyên ghế, lệch vị trí hoặc lơ lửng.
- Nếu hết ghế, khách có thể mua mang đi.
- Xử lý hợp lý khi người chơi di chuyển hoặc cất ghế đang được giữ chỗ hoặc sử dụng.
- Không tạo thêm doanh thu khi NPC ngồi uống.
- Không tự ý thay đổi sức chứa thành lợi thế kinh tế ngoài quyết định đã duyệt.
- Tái sử dụng animation hiện có, chưa cần animation phức tạp.

### H07 — Player Shopkeeper Animation

Nhân viên hoặc chủ quán của người chơi phải hoạt động khi khách mua hàng.

Seller State Machine:

- Idle: Đứng chờ tự nhiên.
- Greet: Tiếp đón khách.
- Accept Order: Xác nhận gọi món.
- Preparing: Pha chế.
- Handoff: Đưa sản phẩm.
- Return Idle: Trở về trạng thái chờ hoặc phục vụ khách tiếp theo.

Animation:
- Cử động tay tự nhiên.
- Gật đầu nhẹ khi tiếp nhận order.
- Thao tác pha chế đơn giản tại quầy.
- Đưa ly về phía khách.
- Mỉm cười sau khi giao sản phẩm.

Đồng bộ animation nhân viên với trạng thái khách hàng.

Không để nhân viên đứng bất động trong toàn bộ quá trình mua bán.

Không tự ý tạo NPC mới, thay đổi ngoại hình hoặc bổ sung animation nhận tiền, đếm tiền, chắp tay.

### H08 — Public NPC Shopkeeper Animation

Các hàng quán NPC xung quanh cũng cần có hoạt động tương tác giữa khách hàng và người bán.

- Tiếp đón.
- Nhận yêu cầu.
- Chuẩn bị sản phẩm đơn giản.
- Giao sản phẩm.
- Khách nhận hàng và rời đi.

Animation phù hợp với loại hàng quán hiện có.

Các giao dịch của hàng quán NPC là mô phỏng cảnh quan, không ảnh hưởng đến ví, nguyên liệu hoặc doanh thu của người chơi.

Không mở rộng thêm hệ thống kinh doanh NPC hoặc thuật toán cạnh tranh kinh tế trong task này.

## 4. Audio

Tái sử dụng audio v0.29 khi phù hợp:
- Gọi món.
- Pha chế.
- Giao sản phẩm.
- Thu hoạch tiền.

Tôn trọng nút mute hiện có.

Không chạy âm thanh liên tục gây khó chịu. Không tự ý bổ sung nhạc nền hoặc thay thế giọng nói đã có.

## 5. Quy tắc thiết kế và kỹ thuật

- Chỉ chỉnh sửa trong phạm vi TASK-007H.
- Giữ nguyên Vietnamese Street Life và Stylized 3D Cartoon Character.
- Giữ nguyên hình ảnh, màu sắc, tỷ lệ và ngoại hình NPC đã duyệt.
- Giữ nguyên animation đi bộ gốc.
- Giữ nguyên ART_LOCK.
- Giữ nguyên cấu trúc UI Kit, HUD và thiết kế gameplay đã duyệt.
- Giữ nguyên D-001 đến D-018 và E01 đến E08.
- Bảo toàn dữ liệu lưu game hiện tại.
- Ưu tiên tái sử dụng code và asset hiện có.
- Không refactor những phần không liên quan.
- Không triển khai Backend, Database, Authentication, Hosting, Gold hoặc thanh toán thật.
- Không mở rộng phạm vi MVP.
- Không tự ý push hoặc merge vào main.

Nếu phát hiện thiếu asset cần thiết mà không thể tái sử dụng, báo cáo cụ thể thay vì tự thay đổi hình ảnh nhân vật đã được duyệt.

## 6. Kiểm thử bắt buộc

Kiểm tra các trường hợp:

- Người chơi mới chưa có nguyên liệu.
- Nhập nguyên liệu và bắt đầu bán hàng.
- Khách gọi cà phê đen.
- Khách gọi cà phê sữa.
- Có nhiều khách xếp hàng.
- Nhân viên pha chế và giao hàng.
- Nhiều NPC sử dụng nhiều ghế.
- Khách mua mang đi khi hết ghế.
- Hết sữa.
- Hết cà phê.
- Nhập thêm nguyên liệu.
- Thu hoạch tiền.
- Reload game.
- Di chuyển hoặc cất vật dụng.
- Không cộng tiền hoặc trừ nguyên liệu trùng lặp.
- Không thay đổi ART_LOCK.

Kiểm tra Desktop và Mobile tại:
- 1440 × 900.
- 1280 × 720.
- 390 × 844.
- 430 × 932.

Chạy npm test và npm run build.

## 7. Deliverables

- Mã nguồn Frontend hoàn thiện TASK-007H.
- Automated tests cho các hành vi mới.
- Chạy được bằng npm run dev.
- Production build thành công.
- Screenshot hoặc preview gameplay nếu có browser test.
- Báo cáo vấn đề còn tồn tại nếu có.

Cập nhật:
- GAME_PROJECT_CONTEXT.md.
- SESSION_HANDOFF.md.
- docs/PROJECT_STATUS.md.
- CHANGELOG.md.
- TASK_BOARD.md.
- tasks/TASK-007H-CUSTOMER-ORDER-SALES.md.

## 8. Tiêu chí hoàn thành

Người chơi có thể bắt đầu kinh doanh, nhìn thấy khách gọi món, nhân viên phục vụ, khách nhận sản phẩm, ngồi uống hoặc mang đi, thu hoạch tiền và tiếp tục đầu tư.

Tất cả trạng thái phải hoạt động nhất quán, không gây sai lệch Economy hoặc làm mất tiến trình.

Đề xuất phiên bản review mới là v0.30 nếu phù hợp với phiên bản mã nguồn hiện hành.

Hãy chủ động thực hiện ngay toàn bộ task. Không dừng lại chỉ để lập kế hoạch. Ưu tiên hoàn thiện P0 trước; thực hiện H08 sau khi P0 đạt yêu cầu.

Sau khi hoàn thành, báo cáo kết quả từng hạng mục H01 đến H08, file thay đổi, build, tests và các giới hạn chưa xử lý.

Dừng lại để Owner review. Không tự chuyển sang TASK-007I.

---

## Implementation handoff — 18/12/2026

# TASK-007H — implementation notes / v0.30 candidate

Frontend only, existing React/TypeScript/Vite. No server, auth, DB, hosting or real payments. No new NPC, sprite generation, recolor, scale changes, walk changes, world shadows, core/economy changes or save migration.

- H01: empty-stock CTA opens existing inventory. Default 25s/demo-hour auto settlement remains (visible tab, stock, optional toggle); starter is 100 / zero stock. The previous one-off 500000 helper is no longer invoked for new saves. Existing boosted saves are untouched.
- H02/H04: confirmedOrders compares consecutive confirmed hourly report deltas for black/milk; validates count and revenue; takes prices in effect for that hour (including pending prices). One quantity-1 receipt per cup. Initial/reload/stale/reset/catch-up do not emit historical orders. Bubble is only shown while its assigned customer orders/waits and follows camera, yielding to HUD/panels. No ledger or stock action from animation. Existing pending cash/collection/flight and atomic gateway maintained.
- H03: one FIFO counter, distance-spaced arrivals, bounded unavailable wait, carried paid product, exits via free cells. Outbound traffic yields and replans at blocked crossings. This is tile navigation, not a general continuous collision solver; tight crossings and contact still require visual review.
- H05: only black when milk empty, no products when coffee empty, reject capacity overflow and resume automatic settlement on restock. Existing core remains authority.
- H06: independent reservations for every reachable, placed, unrotated stool with a compatible approved contact pose. Original NPC identity uses existing seated/hip marker and raised-cup drinking pose with a small hip-anchored sway; other identities, rotated chairs and bench-only choices use takeaway because approved calibrated seated art is missing. Multiple original NPC can sit concurrently. Buying/placing more stools adds eligible seats. Moving/stashing a chair cancels reservation and reroutes paid visitors out at the nearest reachable free grid tile; a small reposition can occur at layout commit. No capacity/economy effect. Existing validated core may reject a layout without any reachable seat.
- H07: seller greet/accept/preparing/handoff/thanks/idle synchronized to counter customer, using existing arm articulation. No payment/count/clasp pose. Current texture lacks distinct facial smile/nod frames; no new face generated. Subtle gesture reuses source pixels, Owner visual review remains required.
- H08: existing public visitors/vendors now include preparation during waiting and handoff synchronized at receipt; decorative-only, no player economy imports or effects.
- Audio: reuse tap for accept, sale/cup clip for preparation, parcel for handoff, collect clip as before; phase transitions emit once, mute/hidden-tab engine unchanged. No new speech/music.

Risks: full browser/physical device visual acceptance is a separate Owner gate. Browser tests are emulated desktop/mobile, not physical touch/sound/performance. All art/animation source hashes must remain unchanged. Reduced-motion mode retains the existing static scene policy; it does not play full seated/service journeys.

Automated module result: 51/51 pass. TypeScript/Vite production build pass. Four-viewport gameplay assertions completed; full runner failed on resource-console assertion. Final post-fix smoke passes 4/4 with zero console/page/HTTP errors; see qa/frontend_v030/QA_SUMMARY.md. Status: Owner review candidate, no TASK-007I.

## Changed files

Runtime: `frontend/src/main.tsx`, `frontend/src/App.tsx`, `frontend/src/components/World.tsx`, `frontend/src/style.css`, `frontend/src/legacy/worldRenderer.js`, `frontend/src/legacy/worldRenderer.d.ts`, `frontend/src/world/playerTraffic.js`, `frontend/src/world/salesOrders.js`, `frontend/src/world/ambient.js`, `frontend/src/world/actorArt.js`, `frontend/index.html`.
Validation/version: `frontend/tests/customerSales.test.mjs`, `frontend/package.json`, `frontend/package-lock.json`, `frontend/README.md`, `qa/frontend_v030/`, new `demo/react_v030/` artifact.
Handoff: context, session, project status, roadmap, changelog, TASK_BOARD and checkpoint manifest. Original assets, ART_LOCK, core, approved walk and gateway/save schema unchanged. actorArt service branch adds a source-pixel nod; walking branch is unchanged.

## Review gate

No TASK-007I. Owner should inspect gait/contact at tight crossings, stool mounting and layout commits on physical desktop/mobile. Current seated art supports only the original identity and unrotated stools. Separate smile/facial-expression frames and calibrated seated poses for other identities/bench/rotated chairs are missing and were not generated. Reduced-motion scene intentionally remains static. These constraints are not production acceptance or physical-device QA.

## Final validation

# TASK-007H / v0.30 — QA and Owner handoff (18/12/2026)

Status: frontend review candidate; Owner visual/physical-device acceptance pending. No TASK-007I.

## Evidence actually executed

- `npm test`: **51/51** Node tests pass (43 existing + 8 customer/sales groups). Tests cover confirmed black/milk deltas and pending prices, no initial/stale/catch-up replay, stockouts/restock/capacity, FIFO and seller states, exclusive multiple stool reservations including added stool, occupied-chair removal, unavailable exit/pathfinding, no economic mutation during visuals, idempotent harvest/reload, and public vendors.
- `npm run build`: **pass**, TypeScript + Vite. Existing ~9.28MB JS chunk warning remains. Standalone rebuilt at `demo/react_v030/CA_PHE_NHO_FRONTEND_v0.30_PLAYABLE.html` (9,308,942 bytes).
- Original **37/37 ART_LOCK** hashes pass; original core/motion/npc_gait/articulated_walk bytes match v0.20 reference. Source art unchanged; only service source-pixel transforms and seated hip-anchored sway added.
- Full browser gameplay assertions completed at **1440×900, 1280×720, 390×844, 430×932**: approved starter 100, CTA stock purchase, default auto sale without +hour, both product bubbles/prices, seller preparing/handoff, two simultaneous seated customers, queue, exact harvest + five flight elements, save reload without replay, camera/Home. Each viewport recorded max 2 seated and max 4 queued. **The full runner exited nonzero at its final console-resource assertion (9 generic 404 messages, URL not captured); do not call this runner wholly passing.** Raw `browser_checks.log` is retained. `workflow_results.json` separates the completed behavior assertions from that failed resource assertion.
- Follow-up after HTML icon/title and visual refinement: **4/4 final Chrome smoke checks pass**, actual nonzero bubble bounds and decoded product icon, no HUD/cash overlap, two seated; **0 page/console errors and 0 HTTP responses >=400**. `final_smoke_results.json` and log are authoritative for this final resource/visual check. The follow-up uses isolated validated stock fixtures and manual +1 hour to shorten setup; the earlier full flows provide the default-auto evidence. A blank explicit favicon was added; the original generic 404 source was not conclusively attributed.
- Actual screenshots: `*empty.png`, `*black_order.png`, `*milk_order.png`, `*seated.png`; final refined UI/gesture images are `*final_order.png` and `*final_drinking.png`.

## H01–H08 results

| Requirement | Result |
|---|---|
| H01 | Empty-stock CTA opens existing inventory; approved starter; default 25s demo auto settlement. Existing owner-adjusted save kept, automatic 500000 override removed from bootstrap. |
| H02 | Confirmed product/qty/transaction-price bubble, camera-following anchor, product icons, hides on handoff and when outside safe HUD area. |
| H03 | Walking/queue/order/wait/receive/seating/drink/depart/unavailable; bounded wait, free-cell paths and exit yielding. Original approved walk preserved. Tight crossing/contact remains a visual gate. |
| H04 | Typed presentation receipts from consecutive confirmed report deltas; no extra stock debit/revenue; existing pending cash and once-only harvest kept. |
| H05 | Milk outage still sells black, coffee outage stops, restock resumes, capacity enforced by unchanged core. |
| H06 | Independent reachable stool reservations; multiple original NPC seated; added stools supported. Missing compatible art falls back to takeaway. Chair move/stash cancels reservation and routes paid customer out. |
| H07 | Existing player seller identity, greet/accept nod/preparing/handoff/thanks/idle, existing arm patches and source pixels. No new face or money/count/clasp pose. |
| H08 | Public vendor prepare/order/handoff synchronized with decorative customer; isolated from player economy. |

Audio reuses tap/cup/parcel/collect engine and existing master mute/visibility handling; no new speech or music.

## Open limitations / Owner review

1. Seated pose/contact is calibrated only for original identity and reachable, unrotated plastic stools. Other identity/rotated/bench choices use takeaway; no new approved poses were invented. Face texture has no distinct new smile frame.
2. Moving/stashing furniture can re-anchor exiting customers to a nearest reachable free tile at layout commit. This is grid navigation with simple yielding, not a general collision solver; dense crossings and foot/hand/seat contact need visual review.
3. Reduced-motion retains existing static-scene policy. Physical mobile touch, speaker/native voice quality and long-session/FPS review are not certified by these tests.
4. Preserve Stage 5 frontend review state. No backend/auth/DB/hosting/payment, public release or next-task approval inferred.

Rollback source and previous manifest are in `rollback/`; previous standalone versions remain. Core/save schema/keys and game gateway are unchanged. Build/dev commands remain in frontend/README.md. Only dependency version metadata changed to 0.30.0; no new runtime library.
