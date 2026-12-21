# TASK-005A — Starter Asset Pilot Specification v0.13
16/12/2026 • Agent 04 Art Designer + Agent 03 UX/UI Designer • In Review

## Phạm vi
Bốn nhóm backlog AP01/AP03/AP07/AP10, tổng cộng 5 nguồn PNG độc lập, tạo bằng AI từ hướng hình ảnh đã duyệt; không cắt ảnh mockup, không thêm SKU, không đổi camera/gameplay đã chốt. Nguồn ảnh riêng lẻ giữ nguyên; hình ghép PDF chỉ scale để tham khảo. Không có engine, animation, file 3D, texture atlas, hay quyền thương mại đã xác nhận.

## Đo tệp
Tất cả tệp mở/giải mã được với Pillow, RGBA và có pixel alpha=0. BBox là vùng alpha ≥128 theo pixel với x0,y0,x1,y1 (x1/y1 exclusive); không phải collision/ground pivot. SHA-256 và metadata đầy đủ trong manifest.v0.13.json.
| ID | PNG | BBox alpha ≥128 | % pixel alpha=0 | Logic |
|---|---|---|---|---|
| cart | 1536×1024 | 369, 36, 1131, 987 | 69.7% | [2, 1] |
| stool | 1536×1024 | 361, 177, 1149, 880 | 78.3% | [1, 1] |
| tile | 1774×887 | 120, 59, 1652, 826 | 62.0% | Không phải SKU |
| npc | 1144×1375 | 356, 40, 784, 1346 | 75.4% | Không phải SKU |
| cash | 1536×1024 | 322, 190, 1197, 825 | 74.6% | Không phải SKU |

## Visual QA — sơ bộ, Owner chưa duyệt
| Mẫu | Quan sát | Blocker trước production |
|---|---|---|
| AT01 / cart | Chất liệu gỗ ấm, mái đỏ nâu, bánh xe, ly và dụng cụ; phù hợp hướng xe nhỏ. Máy pha là chi tiết minh họa baked, không cấp machine riêng hoặc buff. | Camera/scale/2×1 footprint, bánh chạm đất, 4 hướng, mặt icon; không dùng silhouette quyết định collision. |
| AT02 / stool | Ghế nhựa đỏ đúng chất đường phố, reuse hai ghế. | Kiểm chiều cao so với NPC, điểm ngồi, góc khác; kiểm cạnh alpha và occlusion. |
| AT03 / tile | Hình thoi phẳng, màu đất nung, BBox ≈1.997:1 (gần target 2:1). | Chưa kiểm topological grid/seam, mép có fringe mảnh, pixel snap, 128×64 preview/export; không gọi seamless. |
| AT04 / NPC | Cartoon thân thiện, áo kem/quần tối; full-body idle. Tỷ lệ dựng đứng và góc nhìn gần ngang hơn tile/cart. | Chuẩn hóa góc nhìn xuống, tỷ lệ đầu–thân theo master, 4 hướng, anchor và animation; kiểm viền alpha tóc/áo. |
| AT05 / Cash | Hai tờ tiền xanh hư cấu, viền kem, biểu tượng lá, không chữ/mệnh giá. | Viền dày có thể giống thẻ hoặc vàng khi thu nhỏ; giảm rim nếu cần, test trên HUD cream/green ở 24/32/48/64px, disabled/focus, phân biệt Gold hậu MVP. |
| AT06 / scene | Bố cục thử 8×8, xe + 2 ghế + NPC trên lưới minh họa 2:1. | Chỉ scale và point anchor ước lượng, không xác nhận camera/depth/cell occupancy; lưới vẽ thay nền pilot, chưa map môi trường công viên. |

## Handoff 005B — không chạy khi Owner chưa duyệt AT
1. Chốt projection và world unit/pixel với Technical Architect (QD02/03), kích thước, ánh sáng thống nhất; so với concept desktop/mobile.
2. Đo ground/trim/depth anchor và occlusion, giữ footprint catalog; test layout 8×8 + entry trong scene test; chuẩn 4 hướng hoặc lý do chọn facing.
3. Chuẩn hóa tile edges/seam và sampling. Chỉ chốt atlas/export sau benchmark; không gán giả thông số engine hoặc runtime.
4. NPC: dùng thử idle/walk/receive/carry/sit/drink tối giản, cử chỉ và biểu cảm neutral/happy, cup prop theo sale confirmed; không cần lip sync, facial rig phức tạp hoặc IK. Tắt motion, mất mạng/reload/offline không thay doanh thu. Phương án rig/sprite thử và lựa chọn sau benchmark.
5. UI icon: kiểm độ đọc trên HUD ở 24/32/48/64px, disabled state, contrast và tương thích kit; toàn bộ nút/icon/card/wrapper giữ material/tokens đã duyệt. Tiền giấy chỉ đổi hiển thị, không đổi Coin/Gem nội bộ; Gold không xuất hiện MVP.
6. Kiểm provenance, quyền thương mại, alpha fringe, sRGB/export, thiết bị và memory budget trước bulk. Không bổ sung AP02/04/05/06/08/09/11/12/13/14 ở 005A.

## Gate
Nguồn PNG giải mã được và alpha có nền trong suốt: pass. Review visual, camera/calibration, seam, rotation, motion, production runtime / legal: pending. AT01–AT06 cần Owner review; không coi D.4 Approved là nghiệm thu art production. PDF review độc lập: design/STARTER_ASSET_PILOT_REVIEW_v0.13.pdf.
