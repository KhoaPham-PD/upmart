# TASK-006C.4 — P0 final technical validation / v0.22 checkpoint
17/12/2026 (ICT). Owner đã xác nhận “đã sử dụng trên điện thoại, đã đạt” và yêu cầu “Ok tiếp tục hoàn thành TASK-006C cho tôi luôn đi. Bạn cần chủ động hơn”. Đây là acceptance phản hồi Owner về mobile; không có JSON mobile, kích thước thiết bị, thời lượng, chi tiết từng case; không tự suy diễn FPS hoặc screen reader. Không yêu cầu Owner lặp lại kiểm thử mobile tổng quan. Roles Director/Backend/QA trong phiên, không gọi agent độc lập.

## Kết quả thực tế
- Kiểm tra nguồn v0.21 bằng manifest: 489 files + 37 ART locks pass. Gameplay candidate v0.20 và baseline walk v0.18.3 không nâng runtime. v0.22 chỉ thêm QA, kiến trúc khuyến nghị/chi phí, runbook.
- Desktop-class Owner report v0.20: 1680×938, 7 targets ≥44 px, không tràn ngang, 12 manual items pass, 900 RAF intervals/15s (~60 callback/s, p95 17.6ms, 0 >33.33ms). Mobile Owner self-report pass ngày 17/12/2026. Đây là review tích cực thực tế, không phải dữ liệu GPU/benchmark/độc lập.
- Rerun toàn bộ 7 suite v0.20 trong bản sao: domain/server 27/27, economy 92/92, UI mock 16/16, walk/raster 10/10 (32 poses), local reliability 15/15, render lifecycle 12/12 (384 pointer mapping subcases), diagnostic 6/6. Tổng 178 groups/fixtures, không tính subcases lần nữa.
- Thêm 13/13 bài tích hợp HTTP/SQLite thật (P01–P13), synthetic data/temp DB. Tổng 191 groups/fixtures tự động pass; không cộng user checklist. Xem qa/final_v022/regression.log và server_acceptance.json. P09/P10 cố tình tạo lỗi bằng SQLite triggers; stack traces được kỳ vọng, không phải lỗi chưa xử lý.
- 30 concurrent command IDs cùng expectedVersion: đúng một thành công, 29 stale; 30 retries cùng ID/payload: 30 responses giống nhau, chỉ một debit. Restart giữ ledger, exact replay và một starter. Test hai client cùng plot, không phải hai tài khoản. 90 ngày offline so từng giờ, đúng báo cáo/kho/cash và không bán khi hết cà phê. Fault injection ở receipt và settlement rollback state/event; bỏ lỗi và retry thành công. SQLite online backup qua API và restore isolated snapshot: state, ledger và receipts khớp; replay không debit. Không phải cloud restore hoặc production migration.
- Smoke workload 500 GET và 20 mutations; 25 reads đồng thời theo batch, một plot, một process trên loopback, P13 pass. Không phải test sức chứa multiuser hay SLA. Xem JSON để lấy số đo mẫu.
- Browser executable local vẫn thiếu (/usr/bin/chromium wrapper, /usr/lib/chromium/chromium không có). Playwright có nhưng không có engine thực thi; không thử workaround cloud file URL đã bị chặn. Không báo browser E2E tự động, FPS 5 phút, memory/thermal hay kiểm thử screen reader. UI mock bao gồm trạng thái kết nối, focus/pointer. Owner Mobile pass được ghi nhận độc lập.

## Điều kiện nghiệm thu, trạng thái và handoff
| Hạng mục | Kết quả | Ranh giới |
|---|---|---|
| 006C.1 local reliability | Technical tests PASS | single plot loopback; không auth |
| 006C.2 desktop/mobile | Owner review PASS tổng quan | browser engine CI, detailed M01–M04 contact, screen reader, 5-min trace chưa đủ bằng chứng |
| 006C.3 architecture | Design delivered, khuyến nghị stack ở STACK_AND_COST_v0.22 | không mua dịch vụ, không chốt production |
| 006C.4 backend integration | 13/13 PASS cộng regression 178/178 | backup restore lab, không production |
| 006C technical deliverables | COMPLETE for local validation + proposed design | không khai full P0 release gate đạt |
| P0 release gate | REVIEW REQUIRED | real browser/server integration, accessibility/long run, art/rights production, independent PT01–07, Owner release decision |
| 007A identity/ownership | Brief READY, implementation gated | không tạo auth/account thật hoặc public hosting trước gate |
Không dùng TASK-006C completion để coi tất cả yêu cầu release đã đạt. User yêu cầu chủ động, do đó hoàn thành toàn bộ kiểm thử khả thi và soạn brief 007A thay vì yêu cầu review lại mọi tài liệu. Cần duyệt riêng P0 gate/007A scope; không hỏi lại D/E/U/V đã duyệt. Không tự mở 005C, P1 runtime, payment, deploy. Nếu lập lab tiếp khi được phép, synthetic account, cô lập, chạy exact core parity; không đưa v0.20 single-plot server ra ngoài loopback.
