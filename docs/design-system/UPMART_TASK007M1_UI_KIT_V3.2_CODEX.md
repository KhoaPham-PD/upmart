# UpMart · TASK-007M.1 · Tích hợp UI Kit V3.2

**Bàn giao cho Codex · 22/12/2026 · Frontend MVP 1 · KhoaPham-PD/upmart**

> Triển khai trực tiếp trong frontend hiện có. Đối chiếu từng thành phần với giao diện sáng V3.2. Giữ phần đã khớp, sửa phần còn khác, chạy kiểm thử và báo kết quả. Nếu V3.1 đã tích hợp đầy đủ, thay đổi hình ảnh duy nhất của V3.2 là hai nút cộng trên ví.

## 1. Đọc trước khi sửa

1. Đọc AGENTS.md áp dụng cho thư mục định sửa, README, các quy tắc khóa hình ảnh và package.json. Kiểm tra nhánh, commit, git status. Giữ các thay đổi đang làm của chủ dự án.
2. Đối chiếu với UPMART_MASTER_PROJECT_CONTEXT_2026-12-21.md nếu có. Mốc lịch sử là v0.31.0 có 007K. Kiểm tra thực tế 007L, Player Level, Store Level và Gold tại nhánh đang làm. Không ghi đè frontend bằng bản demo v0.29.
3. Mở **UPMART_UI_KIT_V3.2_REVIEW.html** cùng thư mục tài liệu nếu có, chọn giao diện sáng `html.sun`. Dùng các màn tổng quan, nút, thẻ, bảng và chuyển động để đối chiếu. Nếu chỉ có Markdown, dùng đặc tả và CSS cuối file, ghi rõ phần chưa đối chiếu được bằng mắt.
4. Xác định component HUD, ví, thanh thao tác, panel, modal và nguồn dữ liệu thật. Chụp trạng thái trước khi sửa. Ghi lại phần khớp, phần thiếu và vị trí sửa, sau đó thực hiện ngay. Không cần đợi duyệt lại yêu cầu cũ.

**Phân công** — Agent 03 phụ trách UI và trạng thái, 04 kiểm tra hình ảnh, 05 tích hợp frontend. Agent 07 kiểm tra hồi quy. Đây là vai trò trong quy trình dự án. Codex có thể thực hiện tuần tự.

## 2. Thay đổi bắt buộc trên ví

Ví nằm góc phải phía trên, Cash trước Gold. Nền kem sáng có viền ấm, số nâu đậm, icon nổi lệch mép trái, dấu cộng bên phải. Cash là xấp tiền giấy xanh, Gold là cụm thỏi vàng. Giữ asset tiền giấy hiện hành. Dùng hình thỏi vàng trong kit nếu thiếu. Không dùng xu, kim cương hay emoji.

### Kích thước theo chiều rộng bên trong HUD

Dùng container query `wallet-area`, đơn vị px. Mỗi cặp A/B lần lượt là Cash và Gold. Giá trị đơn áp dụng chung. Khoảng đo là chiều rộng vùng chứa HUD, có thể khác chiều rộng màn hình.

| Rộng HUD | Sắp xếp | Rộng thẻ | Cao | Icon | Cỡ số ban đầu | Mặt nút + | Khoảng cách |
|---|---|---:|---:|---:|---:|---:|---:|
| >575 | ngang | 148 | 40 | 51 | 20 | 22 | 16 |
| >452 đến 575 | ngang | 116 | 35 | 42 | 17 | 19 | 10 |
| >394 đến 452 | ngang | 99 | 32 | 36 | 15 | 18 | 9 |
| >296 đến 394 | dọc, sát phải | 127 | 31 | 39 | 16 | 18 | 12 |
| >245 đến 296 | dọc | 115/95 | 31 | 34/31 | 16/14 | 18 | 12 |
| ≤245 | dọc | 107/90 | 31 | 34/29 | 16/14 | 18 | 12 |

- **Lỗi dễ gặp** — `--plus` là chỗ dành sẵn 29/25/22. Kích thước nhìn thấy là `--face:clamp(18px,calc(var(--plus) * .76),22px)`. Giữ chỗ và tâm cũ để số dư không bị xê dịch. Không thu nhỏ nút tăng số lượng mua.
- Nền xanh từ #BAFB67 qua #8EE036 và #69CA22 đến #4DB019. Bo 32%, viền 1px #448D19, bóng đáy #367D15. Dấu cộng trắng rộng và cao 62%, có lớp xanh đậm lệch xuống 1px. Giữ thứ tự khai báo cuối phụ lục để màu cũ không ghi đè.
- Vùng tương tác tối thiểu 44 × 44, căn tâm, không bị cắt bởi overflow. Bản mẫu xếp dọc có khoảng cách giữa hai tâm 43px. Nếu vùng chạm giao nhau, tăng riêng khoảng cách dọc lên 13px để đạt 44px. Đây là điều chỉnh kỹ thuật đề xuất. Kiểm tra chạm sát mép hai nút.
- Dùng button type="button", tên truy cập “Cách nhận Cash” và “Cách nhận Gold”. Hover sáng nhẹ, nhấn xuống 1,7px, focus hiện rõ. Chặn thao tác xuyên xuống bản đồ, bao gồm kéo camera.
- Định dạng số theo vi-VN. Khi đổi số dư hoặc kích thước, đặt lại cỡ gốc, đo vùng số trừ 4px và giảm vừa đủ đến tối thiểu 10px như fitCounters. Đọc được toàn bộ số qua nhãn truy cập. Nếu vẫn tràn, ưu tiên thêm chiều rộng hoặc xếp dọc. Không đổi giá trị, không dùng dấu ba chấm.
- Nút Cash hiện thông báo có số dư và cách thu tiền. Nếu có tiền chờ, ghi “Chạm vào số tiền trên xe để thu {số tiền} Cash.” Nếu chưa có, ghi “Bán cà phê rồi chạm vào số tiền trên xe để thu Cash.”
- Nút Gold hiển thị số dư và tình trạng tính năng. Nếu chưa hỗ trợ, dùng “Hiện chưa hỗ trợ nhận hoặc nạp Gold.” Không tự cộng tiền, mở thanh toán hay đổi tiền. Nếu thiếu trường Gold, hiển thị 0 ở lớp giao diện cho trạng thái chưa kích hoạt, không ghi số giả vào save. Bảo toàn hành vi đã triển khai nếu nhánh mới có tính năng thật, báo rõ khác biệt.

## 3. Tích hợp các thành phần còn thiếu

Dùng cấu trúc và cách đặt tên của repo. Tên trong bảng là gợi ý ánh xạ. Chỉ áp dụng ở màn hình đã có, không tạo tính năng để lấp chỗ trống của prototype.

| Thành phần | Đối chiếu trong HTML | Tiêu chí |
|---|---|---|
| HUD, hồ sơ | hud, progress, scene | Avatar, Player Level và EXP lấy từ người chơi. Store Level gắn với cửa hàng. Không dùng hai cấp thay nhau. Giữ gameplay toàn màn hình và vùng an toàn. |
| Nút, thanh công cụ | buttonSpec, dock-btn | Nút chính xanh, điểm nhấn vàng, nguy hiểm đỏ, phụ kem. Ánh sáng phía trên và bóng đáy. Bao gồm thường, hover, nhấn, focus, khóa, chờ. Giữ action cũ. |
| Thẻ và tab | card, cardGrid, tabBar, statuses | Dùng hình thật 007K, tên, giá, số lượng, trạng thái chọn/khóa/thiếu tiền. Hiển thị lý do rõ, phân biệt ngoài màu sắc. Giữ danh mục hiện tại. |
| Mua sắm | openDialog, wood | Giữ cửa hàng toàn màn hình, lối ra và danh sách. Dùng lại giới hạn số lượng, tổng giá, sức chứa và xác nhận mua. Không trừ hai lần khi nhấn nhanh. |
| Kho, nâng cấp | stock, req, upgrade | Hiển thị điều kiện thật và trạng thái phục hồi. Xe, cửa hàng, máy pha thuộc hướng nâng cấp của 007L. Nếu thiếu logic, ghi phụ thuộc riêng, không tự tạo giá hoặc điều kiện. |
| Giá bán, báo cáo | menu, report | Giữ đơn vị, phép tính và kiểm tra nhập liệu. Tách tiền đang chờ thu với số dư khả dụng. |
| Xây dựng | scene và thao tác hiện có | Đồng bộ nút xác nhận, hủy, trạng thái hợp lệ và bị chặn. Giữ lưới, tọa độ và luật đặt đồ. |
| Modal, toast | openDialog, toast | Dùng khung kem, tiêu đề rõ, nút đóng. Focus vào modal khi mở, Tab trong modal, Esc đóng khi cho phép, trả focus. Thông báo không cướp focus. |

**Cách tích hợp** — Tách token màu, bo góc, bóng, chữ và chuyển động vào hệ thống style đang dùng. Giới hạn selector trong UI game. Giữ lớp hiển thị tách khỏi state và thao tác nghiệp vụ. Không đưa thanh chọn theme, công cụ thử, dữ liệu seed, ảnh nền mẫu, bộ đếm thử hay script thay innerHTML của trang review vào game. Không nhúng HTML bằng iframe. Không đưa CSS toàn cục của trang demo vào ứng dụng.

## 4. Chuyển động và giới hạn

| Tương tác | Thời lượng mẫu | Hành vi |
|---|---:|---|
| Nhấn nút thường | 150–180 ms | Hạ 3px, riêng dấu cộng ví hạ 1,7px |
| Popup | 240 ms | Phóng nhẹ và trượt lên |
| Thông báo | 220 ms | Trượt lên |
| Thu tiền | 630 ms | Tiền giấy bay từ xe về thẻ Cash |
| EXP | 500 ms | Thanh tiến độ tới giá trị mới |
| Đang xử lý | 700 ms/vòng | Dừng khi có kết quả hoặc lỗi |

Tôn trọng prefers-reduced-motion và tùy chọn giảm chuyển động của game. Khi giảm chuyển động, cập nhật kết quả ngay. Chỉ thao tác thu trên xe gọi hành động thu tiền có sẵn một lần. Animation nhận dữ liệu từ kết quả thành công, tuyệt đối không cộng thêm khi kết thúc. Khi đổi kích thước hoặc unmount, dọn listener, observer và hiệu ứng.

Giữ nguyên save, dữ liệu, luật chơi, giá, tồn kho, cách tính EXP, NPC, nhân vật, môi trường, camera và asset đã duyệt. Không thay đổi backend, hosting hoặc cài gói mới chỉ để làm UI. Gold và kho thuộc 007M.2, cảnh quan thuộc 007M.3. Không tự sửa các task này trong lần tích hợp UI.

## 5. Kiểm tra trước khi bàn giao

Trong thư mục chứa package.json của frontend, xác nhận scripts và package manager. Với cấu trúc npm của mốc dự án, chạy npm ci nếu cần cài từ lockfile, npm run dev để xem, npm test và npm run build. Nếu khác, dùng lệnh repo quy định. Báo rõ lệnh nào chưa chạy được.

- [ ] So sánh trước/sau cùng cảnh, cùng số dư ở 1440×900, 768×1024, 430×932, 390×844, 320×568 và 844×390. Kiểm tra hai phía mỗi mốc 575, 452, 394, 296, 245 bằng kích thước container.
- [ ] Đo mặt nút 22/19/18 và vùng chạm 44. Kiểm tra 0, 100, 12.500 và 9.999.999 bằng dữ liệu thử tách biệt. Không tràn, mất số, che avatar hay đè lên nhau.
- [ ] Chuột, chạm, Enter và Space mở đúng thông báo từng ví. Không thay đổi số dư, không kéo camera và không kích hoạt nút khác. Nút cộng số lượng giữ nguyên.
- [ ] Thu tiền trên xe hai lần liên tiếp thật nhanh chỉ ghi nhận một lần cho cùng khoản. Kiểm tra khi giảm chuyển động, xoay màn hình và tải lại.
- [ ] Thử mua, hủy, thiếu tiền, đầy kho, đặt đồ, điều chỉnh giá, xem báo cáo và đóng popup. Xác nhận NPC vẫn ghé mua, chờ, nhận hàng và ngồi như trước nếu đã có.
- [ ] Kiểm tra không mất ảnh, không lỗi console mới, không sửa file khóa hình ảnh. Xem git diff và loại thay đổi ngoài phạm vi do chính task tạo.

**Báo cáo cuối** — Liệt kê file sửa, component áp dụng, ảnh desktop/mobile, lệnh và kết quả kiểm thử, phụ thuộc chưa có và lỗi còn lại. Phân biệt kiểm tra trên trình duyệt giả lập với thiết bị thật. Không tự nhận chủ dự án đã duyệt bản tích hợp, không push/deploy khi chưa được yêu cầu.

## Phụ lục · CSS tham chiếu V3.2

Trích từ khối style của HTML, đã bỏ URL dữ liệu ảnh dài. Phần đầu là lớp cơ sở, phần html.sun là giao diện đích, cuối cùng là các quy tắc ví và dấu cộng. Tra theo selector và chuyển từng quy tắc cần thiết sang component tương ứng. Các khai báo nền bị thay bằng none do tách ảnh chỉ là chỗ giữ vị trí, phải giữ hình thật của dự án.

```css
:root{--paper:#fff7e6;--cream:#f4e4c6;--canvas:#eee8d8;--ink:#453125;--muted:#826b55;--leaf:#39764f;--leaf-dark:#20513a;--lime:#9aba67;--wood:#805036;--wood-dark:#5d3929;--line:#d2b587;--gold:#d99a36;--danger:#b63f36;--r:16px;--lift:0 4px 0 #bb9560,0 7px 13px #51311920;--card-shadow:0 3px 0 #d8be96,0 7px 18px #63472b17;--ease:cubic-bezier(.2,.75,.28,1.2);--motion:180ms}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--canvas);color:var(--ink);font:600 15px/1.45 "Trebuchet MS",system-ui,-apple-system,"Segoe UI",sans-serif}button,input,select{font:inherit;color:inherit}button{cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #468bc5;outline-offset:3px}button:disabled{cursor:not-allowed}h1,h2,h3,p{margin:0}button{transition:transform var(--motion) var(--ease),filter var(--motion),box-shadow var(--motion),background var(--motion)}img{display:block;object-fit:contain;max-width:100%}b,strong{font-weight:800}small{font-size:12px;color:var(--muted)}[hidden]{display:none!important}
.brandbar{background:#234c38;color:#fff5d9;min-height:68px;display:flex;align-items:center;justify-content:space-between;padding:12px clamp(16px,4vw,54px);gap:16px;border-bottom:4px solid #c99953}.brand{display:flex;align-items:center;gap:12px}.logo{width:45px;height:45px;display:grid;place-items:center;background:linear-gradient(#f5d991,#be8438);border:2px solid #ffe5a8;border-radius:13px;box-shadow:0 3px 0 #163827;color:#593f22;font-size:25px;font-weight:950}.logo img{width:43px;height:43px}.brandname{font-size:24px;letter-spacing:-.7px;font-weight:950;line-height:1}.brandname i{font-style:normal;color:#efc676}.brandbar small{color:#d5dac1}.review-tools{display:flex;align-items:center;gap:12px}.review-badge{color:#ffecba;border:1px solid #a5bd83;padding:6px 10px;border-radius:10px;font-size:12px}.small-btn{background:#ffffff15;color:#fff5d9;border:1px solid #ffffff40;border-radius:10px;padding:8px 12px}.small-btn:hover{background:#ffffff28}
.shell{max-width:1500px;padding:24px clamp(12px,3vw,42px) 50px;margin:auto}.intro{display:flex;align-items:end;justify-content:space-between;gap:18px;margin-bottom:17px}.intro h1{font-size:clamp(27px,3vw,40px);line-height:1.12;letter-spacing:-1.4px;color:#284e37}.intro p{color:var(--muted);font-size:14px;margin-top:6px}.switcher{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.switcher select{background:#fff8e9;border:1px solid #d4bb94;border-radius:8px;padding:8px;max-width:210px}
.nav{display:flex;gap:7px;overflow-x:auto;scrollbar-width:thin;margin:0 0 22px;padding:4px 0 8px;border-bottom:1px solid #d1c3a8}.nav button{white-space:nowrap;background:transparent;border:0;border-radius:10px;padding:10px 15px;color:#70523e}.nav button.active{background:#2e6548;color:#fff5de;box-shadow:0 3px 0 #1b4330}.nav button:hover:not(.active){background:#e3d6bc}
.grid{display:grid;gap:19px;grid-template-columns:repeat(2,minmax(0,1fr))}.hero-grid{grid-template-columns:minmax(0,1.65fr) minmax(0,1fr)}.section{min-width:0;border:1px solid #d4bd96;background:#fff9ed;border-radius:20px;padding:20px;box-shadow:0 2px 0 #d7c4a3}.section h2{font-size:20px;letter-spacing:-.35px;color:#423021;margin-bottom:5px}.section>.sub{font-size:13px;color:var(--muted);margin-bottom:17px}.section-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}.section-header h2{margin:0}.full{grid-column:1/-1}.gap-top{margin-top:19px}.section h3{font-size:14px;margin:12px 0 9px;color:#6e523c}.tag{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;padding:3px 9px;background:#e2edc8;color:#43602f;border:1px solid #abc587;border-radius:8px}.tag.warn{background:#fff0bd;border-color:#deb35d;color:#885a20}.tag.err{background:#f9dad1;border-color:#d18a7f;color:#973b30}
.game{position:relative;isolation:isolate;overflow:hidden;min-height:390px;border:3px solid #a67b4c;border-radius:15px;background:#93ac68 none center/cover no-repeat;box-shadow:0 3px 0 #74502e}.game:before{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 1px 25px #47332038;z-index:1}.hud{position:absolute;top:12px;left:12px;right:12px;display:flex;align-items:flex-start;justify-content:space-between;gap:9px;z-index:2}.profile,.wallet,.store-badge{border:2px solid #ad8050;background:linear-gradient(180deg,#fff6dd,#f3dfb7);border-radius:13px;box-shadow:0 3px 0 #714b32,0 5px 12px #34200b40,inset 0 1px 0 white;padding:7px 9px}.profile{display:flex;align-items:center;gap:8px;min-width:155px;max-width:210px}.avatar{width:40px;height:44px;border:2px solid #b79361;border-radius:11px;overflow:hidden;background:#d4e3a1;display:flex;align-items:flex-start;justify-content:center;flex-shrink:0}.avatar img{width:53px;max-width:none;height:auto;transform:translateY(-1px)}.profile-info{flex:1;min-width:0}.profile-title{display:flex;align-items:center;gap:5px;font-size:13px;white-space:nowrap}.level{background:linear-gradient(#6c9d54,#346f46);color:#fffce7;border:1px solid #2c683d;border-radius:6px;font-weight:900;font-size:12px;padding:2px 6px;box-shadow:inset 0 1px 0 #b5d98a}.progress{height:12px;background:#c7ad86;border:1px solid #ac8e66;border-radius:999px;overflow:hidden;box-shadow:inset 0 2px 3px #63402338;position:relative}.progress i{display:block;height:100%;border-radius:inherit;background:linear-gradient(#a9ca68,#549548);border:1px solid #4e853b;box-shadow:inset 0 1px 0 #d8eaa6;transition:width .5s var(--ease)}.profile .progress{height:8px;margin:5px 0 1px}.profile small{font-size:10px;white-space:nowrap}.wallets{display:flex;gap:7px}.wallet{display:flex;align-items:center;gap:6px;min-width:80px;padding:6px 8px;position:relative}.wallet img{width:32px;height:32px}.wallet strong{display:block;font-size:16px;line-height:1.1;font-variant-numeric:tabular-nums}.wallet small{display:block;font-size:10px;text-align:center}.wallet.goldwallet{min-width:74px}.goldbars{display:inline-block;position:relative;width:37px;height:32px;flex-shrink:0;filter:drop-shadow(0 2px 1px #a76b2335)}.goldbars i{position:absolute;width:25px;height:12px;background:linear-gradient(155deg,#ffe394,#e8ae3f 55%,#b77a24 57%,#d99825);border:1.5px solid #b6781f;border-radius:3px;transform:skew(-10deg) rotate(-14deg);box-shadow:inset 0 1px 1px #fff6bc}.goldbars i:nth-child(1){left:1px;top:17px}.goldbars i:nth-child(2){left:11px;top:11px}.goldbars i:nth-child(3){left:4px;top:5px}.store-badge{position:absolute;z-index:2;top:84px;left:13px;padding:5px 8px;font-size:11px;display:flex;gap:5px;align-items:center}.store-badge img{width:24px;height:24px}.collect{position:absolute;left:49%;top:46%;transform:translate(-50%,-100%);z-index:3;border:2px solid #a76c2e;background:linear-gradient(#fff6d4,#f5d682);color:#4b351f;display:flex;align-items:center;gap:5px;padding:6px 12px;border-radius:13px;box-shadow:0 4px 0 #8b582c,0 9px 12px #402d1840;animation:bob 2s ease-in-out infinite}.collect:after{content:"";position:absolute;bottom:-7px;left:44%;width:10px;height:10px;transform:rotate(45deg);background:#f5d682;border-right:2px solid #a76c2e;border-bottom:2px solid #a76c2e}.collect img{width:30px;height:27px}.collect:hover{filter:brightness(1.1)}.collect:disabled{display:none}.game-footer{position:absolute;z-index:2;bottom:10px;left:10px;right:10px;display:flex;justify-content:center}.dock{display:flex;gap:6px;background:#68452cbb;padding:5px;border-radius:15px;backdrop-filter:blur(5px)}.dock-btn{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3px;min-width:66px;height:65px;padding:5px 7px;border-radius:11px;border:1.5px solid #b68b56;background:linear-gradient(#fff7e0,#f1dfb7);box-shadow:0 3px 0 #986433,inset 0 1px 0 white;font-size:11px;font-weight:800;white-space:nowrap}.dock-btn img{width:35px;height:35px}.dock-btn:hover{filter:brightness(1.05);transform:translateY(-2px)}.dock-btn:active{transform:translateY(2px);box-shadow:0 1px 0 #986433}.dock-btn.current{background:linear-gradient(#a0c271,#5f9859);color:#fff8db;border-color:#3b7148;box-shadow:0 3px 0 #315d38}.dock-btn.current img{filter:drop-shadow(0 1px 1px #46632944)}.captionline{font-size:12px;color:#80674e;margin-top:11px}
.btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:42px;border-radius:11px;border:1.6px solid #aa804f;background:linear-gradient(#fff6de,#f1deb9);color:#503823;padding:8px 18px;box-shadow:0 4px 0 #ac824b,inset 0 1px 0 #fff,0 6px 10px #7850271a;font-weight:850;line-height:1.2}.btn:hover:not(:disabled){filter:brightness(1.055);transform:translateY(-1px)}.btn:active:not(:disabled),.btn.press:not(:disabled){transform:translateY(3px);box-shadow:0 1px 0 #ac824b,inset 0 1px 2px #714a362e}.btn.primary{background:linear-gradient(#78a955,#458849 72%,#397743);color:#fff9df;border-color:#397140;box-shadow:0 4px 0 #2f5c38,inset 0 1px 0 #c7df9d,0 6px 10px #405f2526;text-shadow:0 1px 1px #33552d}.btn.primary:active:not(:disabled),.btn.primary.press{box-shadow:0 1px 0 #2f5c38,inset 0 1px 2px #2f5c3850}.btn.gold{background:linear-gradient(#ffda7c,#e4aa46);border-color:#b47b2b;color:#62401c;box-shadow:0 4px 0 #a96c28,inset 0 1px 0 #fff2bc}.btn.danger{background:linear-gradient(#db7e67,#b34c3a);border-color:#953d31;color:#fff6e4;box-shadow:0 4px 0 #80392d,inset 0 1px 0 #f2ba9c}.btn:disabled{background:linear-gradient(#e8e0d0,#cfc7ba);border-color:#b5a897;box-shadow:0 2px 0 #b8ac99;color:#81776b;text-shadow:none}.btn:disabled img{filter:grayscale(.85);opacity:.65}.btn img{width:24px;height:24px}.btn.icon{width:41px;min-height:40px;padding:3px;font-size:22px}.btn.block{width:100%}.btn.sm{min-height:33px;padding:5px 10px;font-size:13px}.btnrow{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0 17px}.button-spec{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 11px}.spec-cell{min-width:0;display:flex;flex-direction:column;gap:7px}.spec-cell small{font-size:11px}.state-pill{display:inline-flex;align-items:center;justify-content:center;gap:7px;background:#e6f0cb;border:1px solid #a8c478;border-radius:9px;color:#3b652d;padding:6px 11px;font-weight:800;font-size:13px}.state-pill.warn{background:#fff0bd;color:#81551d;border-color:#e1b456}.state-pill.err{background:#f8d5cb;color:#92392e;border-color:#d98d7e}.state-pill.info{background:#dbeaf1;color:#345f76;border-color:#a3c1cf}.dot{width:9px;height:9px;background:currentColor;border-radius:50%}
.swatches{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.swatch{border-radius:8px;height:36px;border:1px solid #0002;margin-bottom:4px}.swatches small{font-size:10px;display:block;white-space:nowrap}.swatches b{font-size:11px}.icon-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:9px}.icon-demo{min-width:0;border:1px solid #d7bc94;box-shadow:0 2px 0 #c8a97d;border-radius:13px;background:#fff2d8;padding:8px 4px;text-align:center;font-size:11px}.icon-demo img,.icon-demo .goldbars{width:42px;height:42px;margin:0 auto 4px}.icon-demo:hover{transform:translateY(-2px);filter:brightness(1.04)}
.wood-panel{background:#fff1d4;border:2px solid #a97c4c;border-radius:16px;box-shadow:0 4px 0 #a57745,0 9px 17px #412a1922;overflow:hidden}.wood-header{background:linear-gradient(#96643e,#74482f);color:#fff4d8;padding:13px 16px;display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:2px solid #5e3a27;box-shadow:inset 0 1px 0 #bd9465}.wood-header h2,.wood-header h3{color:#fff4d8;margin:0;font-size:19px;text-shadow:0 1px 0 #4f301f}.wood-header small{color:#f0d6ad}.wood-body{padding:15px}.tabs{display:flex;gap:7px;margin:0 0 15px;overflow-x:auto;padding-bottom:4px}.tab{white-space:nowrap;flex:1;border:1px solid #bf9c68;border-radius:9px;background:#f7e7cb;color:#6e5237;padding:8px 11px;box-shadow:0 2px 0 #d1b381;font-size:13px;font-weight:800}.tab.selected{background:linear-gradient(#719b61,#467e4b);color:#fff8de;border-color:#3c7144;box-shadow:0 2px 0 #365b37}.item-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}.item{min-width:0;position:relative;background:linear-gradient(145deg,#fffbef,#f9e9c7);border:1px solid #d5b27a;border-radius:13px;padding:10px;box-shadow:0 3px 0 #d8bd91;display:flex;flex-direction:column;align-items:stretch;gap:5px}.item.selected{outline:2px solid #6c9a53;outline-offset:-1px;background:#f1f4dd}.item .art{height:89px;object-fit:contain;width:100%;filter:drop-shadow(0 3px 2px #7a51261c)}.item h3{font-size:14px;color:#4c3523;margin:0}.item small{font-size:11px}.item .btn{padding:7px 7px;min-height:34px;font-size:13px;margin-top:auto}.item .btn img{width:19px;height:19px}.item .count{position:absolute;top:6px;right:6px;border-radius:5px;color:#765532;font-size:11px;background:#eedab5;padding:3px 5px}.item.locked .art{opacity:.65;filter:grayscale(.35)}.qty{display:flex;align-items:center;justify-content:space-between;gap:7px}.qty output{width:32px;font-variant-numeric:tabular-nums;text-align:center;font-weight:900;font-size:18px}.qty .btn{min-width:36px;padding:4px 9px}.inventory-list{display:grid;gap:9px}.inventory-row{background:#fff9e9;border:1px solid #e0c99f;border-radius:12px;display:flex;align-items:center;gap:10px;padding:10px;min-width:0}.inventory-row img{width:43px;height:43px;flex-shrink:0}.inventory-row .info{flex:1;min-width:0}.inventory-row b{display:block;font-size:14px}.inventory-row small{display:block;font-size:12px}.inventory-row .btn{padding-inline:12px}.bar-label{display:flex;justify-content:space-between;gap:8px;font-size:13px;font-weight:800;margin-bottom:7px}.capacity{margin:16px 0}.capacity .progress{height:16px}.capacity.full-store .progress i{background:linear-gradient(#efb069,#c2663d);border-color:#a84d35}.notice{background:#fff1c7;border:1px solid #dfbe72;border-radius:10px;padding:10px 12px;font-size:13px;color:#785116;display:flex;align-items:center;gap:7px;margin-top:12px}.notice.good{background:#e5efd1;border-color:#b3ca91;color:#3f6235}.upgrade-compare{display:grid;grid-template-columns:minmax(0,1fr) 26px minmax(0,1fr);align-items:center;gap:7px;margin-bottom:15px}.upgrade-compare>div:not(.compare-arrow){background:#fff8e8;border:1px solid #d5b78c;border-radius:12px;padding:9px;text-align:center}.upgrade-compare img{height:105px;width:100%;margin:auto}.compare-arrow{font-weight:950;font-size:23px;color:#815c32;text-align:center}.requirement{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:8px 0;border-bottom:1px solid #dfc99f;font-size:13px}.requirement:last-child{border-bottom:none}.req-status{font-weight:850;color:#4b7f40}.req-status.bad{color:#ab503b}.requirement img{width:25px;height:25px}.money-inline{display:inline-flex;gap:4px;align-items:center;white-space:nowrap;font-variant-numeric:tabular-nums}.money-inline img{width:23px;height:23px}.cash-fly{position:fixed;z-index:1000;height:33px;width:41px;pointer-events:none;transition:transform .63s cubic-bezier(.3,.1,.25,1),opacity .63s}.wallet.pulse,.progress.pulse{animation:pop .48s var(--ease)}@keyframes pop{50%{transform:scale(1.09)}}@keyframes bob{50%{margin-top:-5px}}@keyframes dialogIn{from{opacity:0;transform:translateY(14px) scale(.95)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes toastIn{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}@keyframes rotate{to{transform:rotate(360deg)}}.spinner{display:inline-block;width:17px;height:17px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:rotate .7s linear infinite}.toast{position:fixed;z-index:1001;bottom:24px;left:50%;max-width:calc(100% - 28px);width:max-content;transform:translateX(-50%);background:#2e5d42;border:2px solid #a7c58a;color:#fff7de;border-radius:13px;box-shadow:0 4px 0 #214532,0 10px 25px #1e382f50;padding:11px 17px;animation:toastIn .22s var(--ease);font-size:14px}.toast.err{background:#a64636;border-color:#ebaa8b;box-shadow:0 4px 0 #733226}.dialog{position:fixed;z-index:100;inset:0;display:grid;place-items:center;background:#1e291f72;backdrop-filter:blur(3px);padding:16px}.dialog .wood-panel{width:min(660px,100%);max-height:88vh;max-height:88dvh;display:flex;flex-direction:column;animation:dialogIn .24s var(--ease);box-shadow:0 6px 0 #6e492d,0 20px 60px #20231855}.dialog .wood-body{overflow-y:auto;overscroll-behavior:contain}.dialog.small-dialog .wood-panel{width:min(430px,100%)}.dialog .wood-header{flex-shrink:0}.item .btn:disabled{opacity:.90}.dialog .item-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.detail-art{height:122px;width:100%;margin:2px 0 10px}.dialog-footer{display:flex;gap:10px;margin:15px 0 4px}.dialog-footer>*{flex:1}.toggle{position:relative;display:inline-flex;align-items:center;gap:8px;color:inherit;font-size:12px;cursor:pointer;white-space:nowrap}.toggle input{appearance:none;width:39px;height:22px;border-radius:20px;background:#b9a98e;border:1px solid #927b58;cursor:pointer;position:relative;flex-shrink:0}.toggle input:after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;background:#fff5de;border-radius:50%;box-shadow:0 1px 2px #38251450;transition:transform .2s}.toggle input:checked{background:#70a365;border-color:#4c8052}.toggle input:checked:after{transform:translateX(17px)}.token-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}.token{background:#f8efd9;border:1px solid #d6bd96;border-radius:11px;padding:12px;display:flex;flex-direction:column;gap:5px;font-size:13px}.token code{font:12px ui-monospace,monospace;color:#624b36}.type-sample{display:grid;gap:10px}.type-sample>div{display:flex;align-items:baseline;justify-content:space-between;gap:10px;border-bottom:1px solid #e4d4b5;padding-bottom:6px}.motion-item{display:flex;align-items:center;justify-content:space-between;padding:11px;border:1px solid #dfc89e;border-radius:12px;margin:8px 0;background:#fff7e5;gap:10px}.motion-item p{font-size:12px;color:var(--muted)}.motion-item b{font-size:14px}.form-input{width:100%;border:1px solid #c9a777;background:#fff9ea;min-height:42px;padding:8px 12px;border-radius:9px}.data-table{width:100%;border-collapse:collapse;font-size:14px}.data-table td,.data-table th{text-align:left;padding:9px 7px;border-bottom:1px solid #e2cda9}.data-table td:last-child,.data-table th:last-child{text-align:right}.view{animation:fade .18s ease-out}@keyframes fade{from{opacity:.5}to{opacity:1}}.footer{margin-top:23px;color:#816950;font-size:12px;text-align:center}.empty{text-align:center;padding:25px 10px;color:var(--muted)}.empty img{margin:auto;width:75px;height:75px;opacity:.65}.kbd{font-size:11px;background:#e4d7bf;border:1px solid #cbb693;padding:2px 5px;border-radius:4px}.status-line{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:12px 0}.demo-note{font-size:12px;color:#886741;line-height:1.5}
@media(max-width:1050px){.hero-grid{grid-template-columns:1fr}.game{min-height:440px}.icon-grid{grid-template-columns:repeat(5,minmax(0,1fr))}}@media(max-width:650px){.brandbar{padding:10px 13px;min-height:60px}.logo{width:37px;height:37px}.brandname{font-size:21px}.brandbar small{font-size:11px}.review-badge{display:none}.review-tools{gap:6px}.small-btn{padding:7px;font-size:11px}.shell{padding:16px 11px 26px}.intro{display:block}.intro p{font-size:13px}.switcher{margin-top:12px;font-size:12px}.nav{margin-bottom:14px}.nav button{font-size:13px;padding:9px 10px}.grid{grid-template-columns:1fr;gap:15px}.section{padding:13px;border-radius:14px}.section h2{font-size:18px}.section>.sub{margin-bottom:12px}.game{min-height:370px;background-position:50% center}.hud{top:7px;left:7px;right:7px;gap:5px}.profile{min-width:0;max-width:53%;padding:5px;gap:4px}.avatar{width:28px;height:33px}.avatar img{width:41px}.profile-title{font-size:11px}.level{font-size:10px;padding:1px 4px}.profile small{font-size:9px}.wallets{gap:4px}.wallet{min-width:0;padding:5px;gap:3px}.wallet strong{font-size:13px}.wallet img{width:23px;height:23px}.wallet small{font-size:9px}.wallet.goldwallet{min-width:0}.wallet .goldbars{transform:scale(.75);width:30px}.store-badge{top:67px;left:7px}.game-footer{bottom:7px;left:5px;right:5px}.dock{gap:4px;padding:4px;width:100%}.dock-btn{min-width:0;flex:1;height:53px;padding:3px 1px;font-size:9px;gap:2px}.dock-btn img{width:27px;height:27px}.game .collect{top:47%}.icon-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.item-grid,.dialog .item-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.item .art{height:83px}.dialog{padding:11px;align-items:end}.dialog.small-dialog{align-items:center}.dialog .wood-panel{max-height:91dvh}.wood-header{padding:10px 12px}.wood-body{padding:12px}.token-list{grid-template-columns:repeat(2,minmax(0,1fr))}.toast{bottom:12px}.btn,.btn.sm,.btn.icon,.item .btn{min-height:44px}.goldbars{width:34px}.upgrade-compare img{height:85px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}body.reduce *,body.reduce *:before,body.reduce *:after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
/* UpMart · màu nắng */
.palettePick{display:flex;gap:3px;align-items:center;border-radius:12px;padding:3px;background:#17392575;border:1px solid #ffffff60}
.palettePick button{display:flex;align-items:center;gap:6px;border:0;border-radius:9px;background:transparent;color:#fff9ee;min-height:33px;padding:6px 11px;font-size:13px;font-weight:800}
.palettePick button[aria-pressed="true"]{color:#512c17;background:linear-gradient(#fffef4,#ffe5c2);box-shadow:0 2px 3px #3d290e3b}
.palettePick button:before{content:"";border-radius:50%;width:12px;height:12px;background:linear-gradient(#9be956,#53b92e);border:1px solid #53992c;box-shadow:inset 0 1px #fff9}
.palettePick button:first-child:before{background:linear-gradient(#78a955,#397743);border-color:#3b6144}
html.sun{
 --canvas:#fff3df;--ink:#542e20;--muted:#805442;--line:#e7be90;--leaf:#78d639;--gold:#ffb221;--danger:#f05a31;
 --sun-cream:linear-gradient(180deg,#fffef8,#fff5e6 35%,#ffe7cf 88%,#ffe2bf);
 --sun-green:linear-gradient(180deg,#b9f866 0%,#94e342 20%,#7cd732 52%,#61c429 83%,#56b827 100%);
 --sun-yellow:linear-gradient(180deg,#ffea87,#ffda46 19%,#ffc02d 58%,#ffac17 89%,#ff9910);
 --sun-red:linear-gradient(180deg,#ffb180,#ff8452 23%,#fa6435 61%,#e94722 100%);
 --sun-blue:linear-gradient(#a7e9ff,#50c6ff 34%,#299af7);

}
.sun body{background:radial-gradient(ellipse at 55% 0%,#fffdf5 0%,transparent 70%),#fff0d7}
.sun .brandbar{background:linear-gradient(100deg,#24734d,#379052);border-bottom-color:#ffc347}
.sun .brandname i{color:#ffda58}.sun .brandbar small{color:#f1ffde}
.sun .intro h1{color:#5d301f}.sun .section h2,.sun .item h3{color:var(--ink)}
.sun .section{background:#fffaf1;border-color:#edc69c;box-shadow:inset 0 2px white,0 3px 0 #eccea6,0 7px 14px #ad66230c}
.sun .switcher select{background:#fffefa;border-color:#e4b887}
.sun .nav{border-bottom-color:#e3c8a5}.sun .nav button:not(.active){color:#70412c}
.sun .nav button:hover:not(.active){background:#ffe7bb}
.sun :is(.btn,.dock-btn,.tab,.icon-demo,.collect),.sun .nav button.active{
  --raised:inset 0 2px 0 #fffffff0,inset 2px 0 1px #ffffff65,inset -2px 0 1px #fffbdd70,inset 0 -2px 0 #a53f0712,0 3px 0 var(--base),0 5px 0 -1px var(--edge),0 7px 7px -2px #833e182c;--base:#efc299;--edge:#bf865a;--rim:#c68e62;--paint:var(--sun-cream);
 isolation:isolate;position:relative;background:var(--paint);border:1.4px solid var(--rim);box-shadow:var(--raised);color:#582e1e;border-radius:14px;font-weight:850;text-shadow:0 1px #fff9de;transition:filter .14s,transform .13s cubic-bezier(.2,.85,.25,1.28),box-shadow .12s
}
.sun .collect{position:absolute;--base:#f5b13b;--edge:#aa6727;--rim:#e6a229;--paint:linear-gradient(#fffdf7,#ffeaa2);z-index:3}
.sun .collect:after{background:#ffeaa2;border-color:#d68e32}
.sun .btn.icon{border-radius:13px}.sun .btn:not(.sm):not(.icon):not(.item .btn){font-size:16px}.sun .game .store-badge{top:92px}.sun .dock-btn.current{color:#244710;text-shadow:0 1px #c4fc8b;-webkit-text-stroke:0}.sun .btn.primary .money-inline{color:#244710;text-shadow:0 1px #c4fc8b;-webkit-text-stroke:0;font-size:15px}.sun .btn.primary .money-inline img{width:24px;height:22px}.sun .avatar img{transform:translateY(-4px)}
.sun .wood-header .btn.icon{border-radius:50%;font-size:23px}
.sun .btn.primary,.sun .dock-btn.current{
 --base:#4fa928;--edge:#387f1e;--rim:#589626;--paint:var(--sun-green);color:white;
 text-shadow:0 1.5px 0 #367216,1px 0 0 #438822,-1px 0 0 #438822,0 -1px 0 #4c9120,0 2px 3px #34751080;paint-order:stroke fill;-webkit-text-stroke:1.4px #367514
}
.sun .btn.gold,.sun .tab.selected,.sun .nav button.active{--base:#ef900d;--edge:#b8641e;--rim:#dc8717;--paint:var(--sun-yellow);color:#603016;text-shadow:0 1px #ffed8a}
.sun .btn.danger{--base:#db4121;--edge:#a3381f;--rim:#c84826;--paint:var(--sun-red);color:white;text-shadow:0 1.5px #9e391b,1px 0 #b8401c,-1px 0 #b8401c,0 -1px #b8401c;paint-order:stroke fill;-webkit-text-stroke:1.3px #a23a18}
.sun .btn:disabled{background:linear-gradient(#f5efe6,#e5dbd1 63%,#d6cabe);border-color:#c2a996;color:#776658;box-shadow:inset 0 2px #fff9,0 2px #bfa794;text-shadow:0 1px #fff9ef;-webkit-text-stroke:0}
.sun .btn:not(:disabled):before,.sun .dock-btn:before,.sun .tab:before,.sun .nav button.active:before,.sun .collect:before{content:"";position:absolute;inset:2px 3px auto;height:43%;border-radius:12px 12px 45% 45%;background:linear-gradient(#ffffff31,transparent);z-index:-1;pointer-events:none}
.sun .btn:not(:disabled):after,.sun .tab.selected:after,.sun .dock-btn.current:after{content:"";position:absolute;top:4px;left:5px;width:10px;height:5px;border-radius:100%;background:linear-gradient(90deg,#ffffffdc,#ffffff57);transform:rotate(-33deg);pointer-events:none}
.sun .btn.sm:after,.sun .btn.icon:after{width:6px;height:3px}
.sun .btn:not(:disabled):is(:active,.press),.sun .dock-btn:active,.sun .tab:active,.sun .icon-demo:active,.sun .nav button.active:active{transform:translateY(3px);box-shadow:inset 0 2px 3px #88450826,0 1px var(--edge);filter:saturate(1.1)}
.sun .btn:not(:disabled):hover,.sun .tab:hover,.sun .dock-btn:hover{filter:saturate(1.08) brightness(1.045)}
.sun .dock{background:#71371692;box-shadow:0 3px 8px #552e2130;padding-bottom:8px}
.sun .tabs{padding-bottom:6px}.sun .tab{border-radius:12px 12px 6px 6px}.sun .tab.selected{color:#622c14}
.sun .item,.sun .inventory-row,.sun .upgrade-compare>div:not(.compare-arrow){background:linear-gradient(145deg,#fffef8,#fff3de 80%,#ffedcf);border-color:#ebb889;box-shadow:inset 0 2px white,0 2px 0 #efc79d,0 4px 9px #a4591914}
.sun .item{padding-bottom:13px}.sun .item .count{color:#83411b;background:#ffe1aa}
.sun .profile,.sun .wallet,.sun .store-badge,.sun .wood-panel{background:linear-gradient(#fffdf6,#ffedd6);border:1.5px solid #c28b5e;box-shadow:inset 0 2px white,0 3px 0 #e7b78b,0 4px 0 #af7855,0 6px 10px #642e1735}
.sun .wood-header{background:linear-gradient(110deg,#ff9825,#ffb729 45%,#ff8b23);border-color:#df7a1e;box-shadow:inset 0 2px #fff7c5}
.sun .wood-header :is(h2,h3){color:white;text-shadow:0 2px 0 #b65a17,1px 0 #c1681a,-1px 0 #c1681a,0 -1px #c1681a;paint-order:stroke fill;-webkit-text-stroke:1.6px #af5615}
.sun .wood-header small{color:#643313}.sun .wood-body{background:linear-gradient(#fff7ed,#ffeacc)}
.sun .level{background:var(--sun-yellow);border-color:#d88c0c;color:#643312;box-shadow:inset 0 1px #fffbc4,0 1px #d98715}
.sun .avatar{background:linear-gradient(#8dd9fa,#fff2d3);border-color:#ecaf69}
.sun .progress{background:#ead2bc;border-color:#d4a882;box-shadow:inset 0 2px 2px #8a522843}
.sun .progress i{background:var(--sun-green);border-color:#6ba92d;box-shadow:inset 0 1px 0 #f1ffd3}
.sun .profile .progress i{background:var(--sun-blue);border-color:#238cd2}
.sun .capacity.full-store .progress i{background:var(--sun-red)}
.sun .toggle input:checked{background:var(--sun-green);border-color:#689e2e}
.sun .state-pill,.sun .notice.good{background:linear-gradient(#f5ffd9,#dbf8a6);border-color:#9dd052;color:#366015}
.sun .state-pill.warn,.sun .notice{background:linear-gradient(#fff9da,#ffe298);border-color:#f2b53d;color:#854010}
.sun .state-pill.err{background:linear-gradient(#fff2e4,#ffcdb8);border-color:#f48e64;color:#973311}
.sun .state-pill.info{background:linear-gradient(#edfbff,#bceafe);border-color:#6cc2ed;color:#1b577e}
.sun .toast{background:linear-gradient(#fffdf6,#ffebcf);border-color:#dda97b;box-shadow:inset 0 2px white,0 3px #d7a475,0 6px 16px #542e203d;color:#4d311e}
.sun .toast.err{background:linear-gradient(#fff5df,#ffd1b7);border-color:#f0714f;color:#9a3118}
.sun .swatch{box-shadow:inset 0 2px 0 #fff9,0 2px #67341325;border-radius:10px}
@media(max-width:650px){.brandbar{flex-wrap:wrap;gap:8px}.palettePick button{padding:6px 8px;font-size:12px}.review-tools{flex-wrap:wrap}.sun .dock-btn{border-radius:10px}.sun .profile,.sun .wallet{padding:5px}.sun .btn.icon:after{display:none}.sun .hud .wallets{gap:4px}.sun .game .store-badge{top:72px}}
@media(max-width:460px){.brandbar .brand small{display:none}.brandbar .logo{display:none}.brandbar .brandname{font-size:19px}.review-tools{gap:7px}.palettePick button{min-height:32px}.small-btn{font-size:12px}}
@media(max-width:360px){.palettePick button{padding:5px 6px}.palettePick button:before{display:none}.sun .hud .avatar{display:none}.sun .dock-btn{font-size:8.5px}}
/* UpMart 3.1 – only the currency counters in the bright HUD */
.sun .hud,.sun .wallet-preview-row{container-type:inline-size;container-name:wallet-area}
.sun .wallets,.sun .hud .wallets{
 --bar:148px;--h:40px;--icon:51px;--plus:29px;--number:20px;--overhang:13px;--gap:16px;
 margin-left:auto;flex:none;display:flex;align-items:flex-end;gap:var(--gap);padding-block:8px 4px;
}
.sun .wallets .wallet{
 position:relative;display:flex;align-items:center;justify-content:center;isolation:isolate;
 width:var(--bar);min-width:0;height:var(--h);margin:0 0 0 var(--overhang);
 padding:0 calc(var(--plus) + 6px) 0 calc(var(--icon) - var(--overhang) + 1px);
 background:linear-gradient(180deg,#fffdf4 0,#fff8ed 26%,#fff1dd 83%,#ffebd7 100%);
 border:1.5px solid #98664b;border-radius:calc(var(--h)*.31);
 box-shadow:inset 0 2px 1px #fff,inset 0 -2px 1px #e8be9c99,0 2px 0 #dca57c,0 3px 0 #965d3f,0 5px 6px #48220c42;
}
.sun .wallets .wallet>div{display:flex;justify-content:center;align-items:center;flex:1;min-width:0}
.sun .wallets .wallet small{display:none}
.sun .wallets .wallet strong{
 flex:none;color:#512516;font-size:var(--number);letter-spacing:-.035em;line-height:1.1;white-space:nowrap;
 font-weight:900;text-align:center;text-shadow:0 1px #fffaf3; font-variant-numeric:tabular-nums;
}
.sun .wallets .wallet>img,.sun .wallets .wallet>.goldbars{
 position:absolute;left:calc(-1 * var(--overhang));top:50%;display:block;
 width:var(--icon);height:var(--icon);transform:translateY(-50%);margin:0;
 filter:drop-shadow(0 2px 0 #71341061) drop-shadow(0 3px 2px #602f1833);
 pointer-events:none;
}
.sun .wallets .wallet>img{transform:translateY(-50%) rotate(-7deg) scale(1.075);filter:saturate(1.36) brightness(1.03) drop-shadow(0 2px 0 #76391680) drop-shadow(0 3px 2px #54260535)}
.sun .wallets .wallet>.goldbars{transform:translateY(-50%) rotate(-9deg);isolation:isolate}
.sun .wallets .goldbars i{
 position:absolute;border:0;transform:none;width:52%;height:44%;border-radius:0;
 clip-path:polygon(0 54%,13% 17%,52% 0,91% 5%,100% 63%,56% 100%,5% 93%);
 background:linear-gradient(133deg,#bb690a,#974709 84%);box-shadow:none;
}
.sun .wallets .goldbars i:before,.sun .wallets .goldbars i:after{content:"";position:absolute;inset:5%;clip-path:inherit;background:conic-gradient(from 17deg at 56% 56%,#ffca22 0deg 46deg,#df7a04 47deg 162deg,#ffa419 163deg 214deg,#ffcf31 239deg 257deg,#fff992 258deg)}
.sun .wallets .goldbars i:after{clip-path:polygon(13% 16%,54% 0,90% 5%,53% 41%,7% 35%);background:linear-gradient(125deg,#fffbe5 22%,#ffe443 30%,#fff583 50%,#ffca17 65%);inset:7%}
.sun .wallets .goldbars i:nth-child(1){left:46%;top:39%}
.sun .wallets .goldbars i:nth-child(2){left:2%;top:47%}
.sun .wallets .goldbars i:nth-child(3){left:23%;top:12%;width:54%;height:49%}
.sun .wallets .goldbars:after{content:"";position:absolute;top:7%;left:31%;width:24%;height:26%;background:#fffef3;clip-path:polygon(48% 0,61% 38%,100% 48%,61% 58%,49% 100%,38% 60%,0 50%,37% 37%)}
.wallet-plus{display:none}
.sun .wallet-plus{
 display:grid;place-items:center;position:absolute;right:calc((var(--h) - var(--plus)) * .42);top:50%;
 width:var(--plus);height:var(--plus);padding:0;transform:translateY(-50%);border:1px solid #ae8166;
 border-radius:calc(var(--plus)*.29);background:linear-gradient(160deg,#fffcf2,#f5e4d2 62%,#edd1bb);
 box-shadow:inset 0 2px 1px #fff,inset 0 -2px 1px #c19c7d48,0 1.6px #ab7d5f,0 3px 3px #75442630;
}
.sun .wallet-plus:before{content:'';position:absolute;inset:50% auto auto 50%;width:max(44px,var(--plus));height:max(44px,var(--plus));transform:translate(-50%,-50%)}
.sun .wallet-plus:after{content:'';width:68%;height:68%;background:linear-gradient(#fffefc 10%,#fffaf5 50%,#f2d4b7);clip-path:polygon(35% 0,65% 0,65% 35%,100% 35%,100% 65%,65% 65%,65% 100%,35% 100%,35% 65%,0 65%,0 35%,35% 35%);grid-area:1/1}
.sun .wallet-plus i{grid-area:1/1;width:82%;height:82%;background:#80533d;clip-path:polygon(32% 0,68% 0,68% 32%,100% 32%,100% 68%,68% 68%,68% 100%,32% 100%,32% 68%,0 68%,0 32%,32% 32%)}
.sun .wallet-plus:hover{filter:brightness(1.06) saturate(1.12)}
.sun .wallet-plus:active{transform:translateY(calc(-50% + 1.7px));box-shadow:inset 0 2px 2px #95522a49}
@container wallet-area (max-width:575px){
 .sun .wallets,.sun .hud .wallets{--bar:116px;--h:35px;--icon:42px;--plus:25px;--number:17px;--overhang:12px;--gap:10px}
}
@container wallet-area (max-width:452px){
 .sun .wallets,.sun .hud .wallets{--bar:99px;--h:32px;--icon:36px;--plus:22px;--number:15px;--overhang:9px;--gap:9px}
}
@container wallet-area (max-width:394px){
 .sun .wallets,.sun .hud .wallets{flex-direction:column;--bar:127px;--h:31px;--icon:39px;--plus:22px;--number:16px;--overhang:11px;--gap:12px;padding-top:3px}
}
@container wallet-area (max-width:296px){
 .sun .wallets,.sun .hud .wallets{--bar:109px;--icon:34px;--overhang:10px}
}
@container wallet-area (max-width:296px){
 .sun .wallets .goldwallet{--bar:95px;--icon:31px;--overhang:8px;--number:14px}
 .sun .wallets .cashwallet{--bar:115px}
}
@container wallet-area (max-width:245px){
 .sun .wallets .goldwallet{--bar:90px;--icon:29px;--overhang:8px}
 .sun .wallets .cashwallet{--bar:107px}
}

.sun .wallet-plus{
 --face:clamp(18px,calc(var(--plus) * .76),22px);
 width:var(--face);height:var(--face);
 right:calc((var(--h) - var(--plus)) * .42 + (var(--plus) - var(--face)) / 2);
 border-radius:32%;border:1px solid #448d19;
 background:linear-gradient(#bafb67,#8ee036 28%,#69ca22 61%,#4db019);
 box-shadow:inset 0 1.5px 0 #eeffc0,inset 1px 0 1px #d9ff9399,inset -1px -1px 1px #448f2326,0 1.5px 0 #367d15,0 3px 4px #59381440;
}
.sun .wallet-plus i,.sun .wallet-plus:after{width:62%;height:62%;clip-path:polygon(37% 0,63% 0,63% 37%,100% 37%,100% 63%,63% 63%,63% 100%,37% 100%,37% 63%,0 63%,0 37%,37% 37%)}
.sun .wallet-plus i{background:#377a1c;transform:translateY(1px)}
.sun .wallet-plus:after{background:white;z-index:1}
.sun .wallet-plus:active{box-shadow:inset 0 2px 3px #2d731855,0 1px #367d15}
```

