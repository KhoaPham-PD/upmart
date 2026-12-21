# Cập nhật 17/12/2026 — v0.23 / Stage 4 review, Stage 5 Frontend-first
Owner yêu cầu hoàn thiện Giai đoạn 4 trước; Giai đoạn 5 ưu tiên FE demo GitHub/Vercel, tiếp theo BE/DB/Auth/Hosting đề xuất tiết kiệm đủ dùng, **QA & Security tổng thể sau khi các phần trên hoàn thành**. Stage 4: 9 mẫu art mới tách sprite + 3 đề xuất reuse asset công viên, gallery 14/14 SKU build, 23 thẻ; A01–A04 chờ review Owner, pivot/scale/direction/occlusion/rights chưa đóng. Giữ nguyên NPC gốc và walk v0.18.3, baseline v0.18.3, candidate v0.20 exact bytes, art locks, mọi quyết định D/E/U/V và luật. Không tự promote nguồn mới. Demo static preview byte-identical v0.20 tại demo/stage5_preview/index.html (chưa React, chưa deploy). Stage 5 đề xuất React/TS/Vite + Canvas/core giữ lại, sau FE mới hạ tầng: Node/Render + Supabase Postgres/Auth, $0 sandbox, $7 controlled staging, $32 base pilot nếu solo Hobby eligible; +$25 nếu Render Pro workspace cần; chưa duyệt/chọn/mua. Không mở P1, Gold, payment. Agent 04/03 đang phụ trách art; Agent 05 kế tiếp; 06 BE; 07 QA cuối. Xem docs/art/STAGE4_ASSET_REVIEW_v0.23.md, docs/technical/STAGE5_FRONTEND_FIRST_v0.23.md, tasks/TASK-005C-STAGE4-COMPLETION-v0.23.md, tasks/TASK-007F-FRONTEND-FIRST-BRIEF-v0.23.md. Mọi status phía dưới là lịch sử.

---

# Stack và dự toán vận hành — v0.22
17/12/2026. Khuyến nghị kỹ thuật cho MVP web/mobile, chưa mua/uỷ quyền nhà cung cấp, chưa tạo cloud/account/project. Giá USD tham khảo từ tài liệu chính thức truy cập trong phiên ngày 17/12/2026; giá và giới hạn có thể đổi. Không phải báo giá hóa đơn hoặc SLA.
## Đề xuất mặc định
| Layer | Candidate | Lý do |
|---|---|---|
| Client | Giữ Canvas 2D + DOM + JS runtime v0.20 | không đổi hình/UX/engine; bundle offline còn để QA |
| API | Node.js + HTTP API, lúc triển khai chọn phiên bản LTS được host hỗ trợ | reuse deterministic JS core; authoritative transaction adapter |
| Dev | Node 24 (đang test) + SQLite local | 191 nhóm/fixture đã pass trên source hiện tại; không deploy SQLite spike |
| Online data | PostgreSQL managed (ưu tiên Supabase) | relational constraints, transaction, owner scoped receipts; tách lab |
| Identity | Supabase Auth ứng viên; managed identity; email-based flow đề xuất để review | không tự lưu mật khẩu, không dùng email làm account ID; chọn phương thức và chống abuse trước real signups |
| App hosting | Render paid web service candidate (same-origin UI/API); region Singapore candidate | một backend thay vì nhiều service; Supabase hỗ trợ Singapore cùng khu vực; phải đo latency thực, xác nhận privacy/region trước production |
| Asset delivery | bundle hiện tại từ app; cache versioned public assets sau profiling | không thêm art/scope; không tải lại atlas mỗi request; không tính dữ liệu private vào cache |
Không migrate hay chốt provider bằng giả định. Lab 007A có thể abstract identity/persistence và dùng synthetic accounts, test PostgreSQL khi môi trường phù hợp; cần gate trước khi triển khai. Hosting Render + DB Supabase là hai nhà cung cấp, cần TLS và connection pool phù hợp; không coi private network xuyên provider khả dụng. Secret server-side, không cấp service-role key cho client. Không mở port loopback spike. Hub projection chỉ allowlist read-only.
### Đối chiếu phương án
- A (ưu tiên): Render cho Node + Supabase PostgreSQL/Auth. Ít công xây identity/db, không phải xây hệ thống đăng nhập từ đầu. Rủi ro hai nhà cung cấp, egress, cấu hình pool/session/backup.
- B: Railway cho Node + Supabase PostgreSQL/Auth. Railway Hobby có mức tối thiểu 5 USD/tháng tính vào usage, Pro 20 USD tối thiểu; chi phí usage thay đổi. Thích hợp lab/staging nếu quote và khu vực phù hợp.
- C: VPS tự quản Node/PostgreSQL/identity: có thể linh hoạt, nhưng cần patch, backup, TLS, monitoring và vận hành; không khuyến nghị cho MVP một người + AI. Không có báo giá được kiểm chứng ở đây.
## Dự toán theo giai đoạn (USD/tháng; không phải mức tiêu thụ được benchmark)
| Giai đoạn | Cấu hình giả định | Minimum tham khảo | Budget planning |
|---|---|---:|---:|
| Dev local | SQLite + Node local, synthetic | 0 chi phí cloud mới | 0 (không tính máy/Internet) |
| Lab cloud riêng (chỉ khi duyệt) | free Supabase + free Render cho test ngắn | 0 trong giới hạn | 0–10 dự phòng, không dùng free cho public launch |
| Pilot nhỏ trả phí | 1 web instance Render paid từ 7 + 1 Supabase Pro từ 25 | 32 | 42–62 (10–30 reserve) |
| Alternative pilot | Railway Hobby usage minimum 5 + Supabase Pro 25 | 30, không cố định | quote theo CPU/RAM/storage/egress |
Khoản dự phòng chỉ là ngân sách nội bộ tùy chọn, chưa phải phí nhà cung cấp. Không cộng VAT, domain, SMTP/email, support, dịch vụ observability, additional compute/DB storage/bandwidth, dự án staging riêng, backup PITR, marketing, store fees, thuế hay tỷ giá. Supabase Pro giá công bố từ 25 USD/1 dự án với giới hạn nêu trên trang pricing, backup hằng ngày giữ 7 ngày; kiểm tra lại khi đặt mua. Free Supabase có thể pause sau 1 tuần không hoạt động; Render free sleep sau khoảng 15 phút không có traffic, nên chỉ dùng lab. Lazy settlement server clock vẫn là cơ chế nghiệp vụ, không phụ thuộc browser hoặc chạy NPC nền, không đổi D-014; wake-up có thể ảnh hưởng UX online. Không gọi free tier production 24/24. Không có khoản chi phát sinh trong phiên này.
## Mô hình chi phí cần đo trước khi mở pilot
- Giả định thiết kế để lập kịch bản, không dự báo số user: 100/1000 DAU, 3 phiên/ngày, 10 commands + 30 state reads/phiên. Tương ứng 12.000/120.000 requests/ngày (trừ asset); tỉ lệ peak cần đo, không suy từ 500 loopback reads. Với completed commands 3.000/30.000 mỗi ngày tương ứng, đo kích thước receipt/state/event và policy retention trước estimate DB.
- Egress phụ thuộc assets cached và state payload, không nhân toàn bộ HTML atlas theo mọi state request. Nếu mỗi phiên có 0.5–2 MB network transfer trung bình (giả định cần đo), 1000 DAU×3×30×0.5–2 MB ≈45–180 GB/tháng, chưa tính overhead/backend/visit. Chưa cam kết miễn phí trong quota; measure thực tế.
- Bật cost alarms/spend protection nếu provider có, đánh giá quota hàng tuần; ngưỡng pilot đề xuất 62 USD/tháng, Owner duyệt trước khi bật paid; không tự bật autoscale hay purchase. Nếu vượt budget, điều tra traffic, cache assets, optimize state read/indices; không cắt thời gian offline hay áp phí gameplay.
## Nguồn chính thức
- Supabase Pricing: https://supabase.com/pricing
- Supabase DB-only cost/compute and backup: https://supabase.com/kb/faqs/platform/database-only-cost
- Supabase region: https://supabase.com/docs/guides/platform/regions
- Render paid web compute starting price: https://render.com/hosting/docker ; plan details https://render.com/pricing
- Render free limits: https://render.com/docs/free ; region https://render.com/docs/regions
- Railway usage prices: https://docs.railway.com/pricing
