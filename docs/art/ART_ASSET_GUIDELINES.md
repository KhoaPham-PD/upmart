# Cập nhật TASK-005B v0.14
AP01/03/07/10: visual pilot đã duyệt, bản thử calibration. AP02/08/09/11: nguồn prototype (4 park props, 9 icon, 4 frame walk 1 hướng + pose/turnaround); không runtime-ready. AP04/05/06/12/13/14 còn chưa production. Xem docs/art/calibration/ASSET_CALIBRATION_SPEC.md. AC01–06 In Review; gate kỹ thuật mở, bulk blocked.

---
# Cập nhật TASK-005A v0.13
Bộ starter pilot có 5 nguồn PNG một góc nhìn; review AT01–AT06. Chưa có runtime-ready export, NPC motion/rig, kho atlas, pivot hay camera đo chính xác. Giữ nguyên quy cách đây; xem docs/art/pilot/PILOT_ASSET_SPEC.md và manifest.

---
# Art Asset Guidelines — Vietnamese Street Life
## Quyết định và giới hạn
Đã duyệt: môi trường Vietnamese Street Life, NPC Stylized 3D Cartoon Character, camera Isometric 2.5D, phong cách hình ảnh của references/VISUAL_MASTER_REFERENCE.png. Chưa duyệt riêng: tỷ lệ 3–4 đầu, tile 128×64, lighting chi tiết, số biến thể, quy cách export; dưới đây là production proposal. Không tự tạo asset hoặc ngành mới ngoài MVP. Ảnh concept không phải sprite sheet.

## Art bible
- Không khí công viên Việt Nam: lối đi lát gạch, cây nhiệt đới, bồn hoa, ghế nhỏ, xe cà phê gỗ/kim loại, chi tiết mái ngói và ánh nắng ấm. Bên ngoài plot là môi trường trang trí, không mua được hay ảnh hưởng doanh thu.
- Chất liệu vừa đủ chi tiết ở scale nhỏ: gỗ matte, ghế nhựa màu đất/đỏ gạch, kim loại ấm; tránh logo thật, signage thương hiệu hoặc chữ in trực tiếp vào sprite. Text biển hiệu render riêng khi có spec; không thêm tính năng đặt tên/đổi biển ngoài yêu cầu.
- NPC đầu hơi lớn (3–4 đầu đề xuất), dáng bo tròn, thân thiện, trang phục Việt Nam hiện đại, hình dáng dễ đọc. Tạo nhiều tông da và trang phục không gắn quy tắc chi tiêu với tuổi/nghề. Không thêm avatar điều khiển tay.
- Concept có ví 12.450, Gem, năng lượng, 3 ghế, nhiệm vụ/quà, level, giá “15K/18K” và community: không dùng những chi tiết này như căn cứ gameplay. Cảnh starter thực tế: 100 Coin, 1 xe, 2 ghế, stock theo server, 5 action, không Gem/P1 controls.

## Projection và vị trí
Đề xuất source tile 128×64 px (2:1 dimetric trong pipeline 2.5D), không perspective lens, camera orthographic giả lập, hướng cố định. Với tile center (x,y): screenX = originX + (x-y)*64; screenY = originY + (x+y)*32. Tile 8×8; entry (0,0). Tất cả asset dùng cùng camera, scale, hướng sáng trên-trái, bóng mềm ngắn. Tạo 4 hướng xoay footprint 0/90/180/270 theo grid (symmetric có thể alias); không chỉ xoay ảnh 2D ngẫu nhiên. Collision footprint độc lập bbox sprite; anchor tiếp xúc đất, shadow là layer không tương tác; cắt transparent padding có offset giữ anchor. Sort theo chân/ô xa-gần; asset nhiều ô dùng metadata depth; test cây và mái che không che nút/entry. Chi tiết thuật toán sort, atlas và engine TBD TASK-006.

## Danh mục pipeline
| Asset group | SKU / footprint | Output cần chuẩn bị ở TASK-005 |
|---|---|---|
| Ground/environment | tile, outside park path, cây/bồn hoa nền | tile repeatable + props môi trường (không tính SKU) |
| Starter | cart 2×1, stool 1×1 ×2 | 1 set đồng bộ, silhouettes rõ, 4 hướng nếu bất đối xứng |
| Equipment | machine 1×1, storage 2×1 | separate visual and collision; không tự tăng chỉ số |
| Building | kiosk 2×2, shop 3×3 | module theo footprint catalog, cửa/đường phục vụ không cản cart |
| Furniture | table 1×1, bench 2×1 | reusable, scale theo chân NPC |
| Decor | plant/lamp/sign/fence 1×1; floor/canopy 2×2 | floor base layer; fence blocks; canopy/occlusion test |
| Ingredient icons | coffee, milk | icon square readable 32px, không tạo stock khác |
| NPC | walk, idle, order, sit, leave | 1 base rig hoặc sprite set, palette/clothing variants; 4 hướng; frame count TBD |

Không tự thay đổi quyết định “mỗi layout có service point và ít nhất ghế tiếp cận”, máy/kho hiệu ứng được lưu như quyền upgrade ngay cả khi cất vật phẩm theo catalog.

## Naming và metadata
File đề xuất prod/art/{category}/{sku}/{sku}_r000.png; r090/r180/r270. NPC npc_base01_walk_r000_000.png. Không overwrite phiên bản đã duyệt. PNG RGBA transparent (sRGB); source master lưu riêng, atlas/WebP sau benchmark. Metadata JSON xem ART_ASSET_MANIFEST.template.json. Mỗi export có id, catalogSku/null, footprint, rotation, origin/anchor px, layer, depth anchor, path, source version, provenance, license status, file dimensions, review status. Không khai metadata giả cho asset chưa sản xuất. Mục tiêu pack size, số frame, DPR/Texel budget chưa chốt.
 
## Acceptance / asset production gate
- Cùng camera/light/scale khi ghép 1 cart + 2 ghế + NPC trên 8×8 ở desktop/mobile; shadow không làm sai footprint.
- Kiểm tra alpha fringe, góc 90°, clipping, pivot jitter, baseline chiều cao, chân tiếp đất, tile seam, readability 32px icon.
- Không bake HUD, currency, timer, watermark; không dùng artwork game có sẵn làm sprite.
- Prompt, output gốc, license/nguồn và chỉnh sửa được lưu. AI sinh asset chỉ là nguyên liệu; cần chỉnh và QA consistency trước production.
- Starter pack test trước bulk generation. Chưa có asset phân lớp, sprite sheet, model 3D hoặc animation chính thức trong v0.8.


## Delta v0.9 (ưu tiên hơn ghi chú lịch sử nếu mâu thuẫn)
Owner yêu cầu UI element đồng bộ concept và Simple NPC Animation. Review HF01–HF06 cùng chi tiết DS chưa duyệt. Tham chiếu docs/high-fidelity/GAME_UI_KIT.md, docs/art/NPC_ANIMATION_CATALOG.md và docs/art/ANIMATION_HANDOFF.md. Giữ nguyên token base, component contract và luật chơi. Không production asset hay animation phức tạp trong MVP. TASK-004D.1 đã mở để review; D.2 chờ duyệt.
