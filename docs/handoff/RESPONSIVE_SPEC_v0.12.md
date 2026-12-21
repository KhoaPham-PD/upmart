# TASK-004D.4 — Responsive Specification v0.12
16/12/2026 | Agent 03 UX/UI | In Review — kỹ thuật đề xuất, không thay UI/luật chơi đã duyệt.

## 1. Mục tiêu và nguồn
Owner duyệt S01 Desktop/Mobile và GF01–GF06. Hướng đã duyệt U02: desktop side panel, mobile bottom sheet. Dùng UI Kit Cash và các component CMP-01–21, không thêm action. S00–S09 P0; S10–12 P1 riêng. Các ảnh concept là tham chiếu thẩm mỹ, không đo pixel từ artwork. Nguồn: ../high-fidelity/MAIN_GAMEPLAY_S01.md, GAMEPLAY_FUNCTIONAL_SCREENS.md, FUNCTIONAL_VISUAL_QA.md; ../design-system/RESPONSIVE_RULES.md; ../../design/design-tokens.json và game-ui-kit.visual-tokens.json. Mọi số đo bên dưới là **contract đề xuất để thử nghiệm**, không phải kết quả QA thiết bị.

## 2. Quy tắc kích thước & safe area
| Vùng | Compact portrait <768 | Tablet portrait 768–1023 | Wide ≥1024 / medium landscape đủ chỗ |
|---|---|---|---|
| Safe area | mỗi cạnh max(16px, inset thực) | tương tự | tương tự |
| HUD (chiều cao dự trù) | 96 (2 dòng, wrap nếu text lớn) | 96 | 56 tối thiểu, wrap khi cần |
| Toolbar S01 | 5 cột ngang, gap 4, min target 44px; ≥72 cao | tương tự | nhóm 5 công cụ, ≥72 cao |
| Scene | fit vùng còn lại, không biến dạng, không che plot/lối vào | tương tự | thu viewport trước khi fit vào phần trái |
| Gap vùng | 8px | 8px | 8px; cách panel 12px |
| Panel | sheet bên dưới; body cuộn, header/close và footer sticky | sheet như compact | rộng min(360px,40% viewport), scene ≥55% chiều rộng hữu dụng khi chọn side |
| Build | compact sheet, 35dvh là cap mục tiêu; header/CTA luôn thấy | tương tự | inspector bên phải, chỉ giữ control cần thiết |
| Kho/Menu | panel mặc định tối đa 65dvh, giới hạn theo vùng scene | tương tự | body scroll |
| Shop/Report dài | sheet mở rộng tối đa 90dvh; có thể che scene ở chế độ xem chi tiết, đóng trở lại S01 | tương tự | panel phải scroll |
| Confirm/loading/recovery | dialog max-width 480, margin an toàn 16; body scroll; CTA sticky; overlay có focus management | tương tự | dialog giữa viewport |

S01 header/tab wrap theo thực tế, không ép fixed height nếu tăng cỡ chữ. Dùng min-height, không clip tiền/tên/nguyên liệu; hiển thị toàn số dư hoặc wrap có kiểm soát, không đổi giá trị. Số tiền vi-VN không ký hiệu tiền thật; screen reader đọc “... tiền”. Toolbar năm mục Xây dựng/Mua sắm/Kho/Menu/Báo cáo; nếu sheet che toolbar, luôn có nút Đóng ≥44px và trả focus. Không add Gold, nút nạp, action khác. Khi đóng, giữ camera state và dữ liệu confirmed; draft theo flow hiện có. Khi đổi hướng thiết bị/resize, bảo toàn draft, lựa chọn, request pending và focus nếu có thể; không reload hay tạo mutation.

## 3. Quy tắc layout có thể tính trước
Đề xuất kiểm bằng CSS px hiện hữu, không dùng tọa độ tuyệt đối từ ảnh. SafeRect W'=W−L−R, H'=H−T−B. L,R,T,B=max(16px, safe area thực). HUD Hh, toolbar Ht ≥72, khoảng cách g=8. S01: vùng plot W'×max(0,H'−Hh−Ht−2g). Side: panel P=min(360,floor(.40W)); main scene W'−P−12; nếu medium chỉ dùng side khi scene ≥55% W'. H scene giữ như S01. Portrait sheet thay toolbar trong thời gian mở: Hbuild=min(floor(.35H),H'−Hh−2g); Hdefault=min(floor(.65H),max(0,H'−Hh−2g−96)), chừa 96px scene khi có thể; Hfull=min(floor(.90H),H') overlay đọc dài. Scene height = H'−Hh−sheet−2g. Build không dùng full sheet; khi cap quá thấp do chữ/phím/zoom thì scroll nội dung inspector, không thu target. Landscape ngắn (đề xuất ngoại lệ ≥600px && H<480) có thể dùng side inspector thay sheet nếu đủ 55% scene; ưu tiên build không che plot. Không có thay đổi hướng camera/zoom. Nếu không đủ cho thao tác scene, ghi blocker usability; không tự thêm pinch/pan/rotate camera.

Grid 8×8 nguồn logic, projection 2:1 tile thử 128×64 (source px). Bounding box flat plot 1024×512; fitScale = min(sceneW/1024,sceneH/512) (chưa gồm chiều cao sprite, margin an toàn và occlusion). Tọa độ màn hình và hit-test phải từ projection thật; tile nhỏ không đồng nghĩa tất cả tile có target 44px. 44px cho nút UI; chọn ô phải kiểm usability touch + keyboard. Mục tiêu keyboard focus ô hợp lệ, phím mũi tên di chuyển theo grid, Enter trên CTA xác nhận (đề xuất accessibility phải thử); không charge từ hover/drag. Preview local màu xanh/check hoặc đỏ + text; server quyết định. Không cam kết thao tác tile nhỏ đủ dùng nếu chưa thử.

## 4. Quy tắc screen / state
| View | Compact / landscape | Wide | Required state fields |
|---|---|---|---|
| S00 | full safe loading/error | full | loading, retry; không fake wallet |
| S01 | 2 dòng HUD, toolbar 5; safe scene | HUD hàng, 5 tools; fit | status, tiền, stock, stale |
| S02 | sheet dài, scroll list; item card ảnh + text không vỡ | panel phải scroll | lock/limit/insufficient, footprint, giá, owned; Đặt thử |
| S03 | compact sheet hoặc side short landscape; sticky action row; đủ plot | inspector phải | ghost, cost dự kiến, rotate/hủy/xác nhận; reason; owned/move/stash |
| S04 | sheet, shared capacity, stepper ≥44, sticky Tiếp tục | panel | confirmed 30/10/40; draft; cost; full/discard; no refund |
| S05 | dialog trên S04, scroll & CTA; backdrop không commit | dialog | exact quantity, projected 42/55, cancel/submit, pending/reject |
| S06 | sheet; recipe + current + draft + estimate, footer | panel | bounds, current vs pending/effective hour |
| S07 | sheet dài; metrics theo thứ tự, số không cắt | panel | interval, sales/stockout, loading/zero/error, không claim |
| S08 | dialog/full safe area, scroll exact discard, footer | dialog | 0 tiền/120 sữa, lượng bỏ chính xác, cooldown theo server |
| S09 | callout không che CTA/scene quan trọng, dismiss | callout | mở Kho/bỏ qua; no reward |
| S10–12 | P1 riêng; responsive direction theo U02 | P1 riêng | auth, publish/hide, read-only, unavailable; high-fi pending trước P1 |

## 5. Component details & accessibility
- Giữ token CSS base, palette Cash/cream/green, blue preview/error red có chữ. Concept phông/asset chưa phải font/texture final. Dùng Be Vietnam Pro khi font được cung cấp/license; fallback system-ui. Body 16, small/label 14, caption 12, heading 20/24; số 24 tabular theo base. Spacing 4/8/12/16/24, radius theo base 6/10/14/20. Nút 44px, padding 12/16, icon 24px, panel padding 16px; touch stepper và close 44×44. Không thêm icon không chức năng.
- Panel hẹp: text wrap; CTA primary toàn chiều rộng nếu row không đủ; footer không nằm dưới keyboard/home indicator. Scroll body có overflow-y, container min-height:0. Khi keyboard mở, vùng nhập/CTA cuộn tới được; không reset draft. Tránh nested scroll trừ panel/body rõ ràng. Dialog focus trap; Escape/đóng chỉ hủy draft chưa gửi; không cancel mutation đang xử lý. Screen reader dùng text status + icon, accessible name cho icon-only, thông báo server confirmed một lần, không spam NPC.
- Hover chỉ thiết bị hỗ trợ; focus visible 2px, reduced motion 0ms theo MOTION_GUIDELINES; pending giữ chiều rộng nút, chặn duplicate. Scroll/rotate gesture không tự commit. Contrast dùng token kiểm toán trước runtime, không suy ra contrast artwork.
- Xem RESPONSIVE_QA_MATRIX.md ở cùng thư mục. Kiểm thử hình học là tính số, không phải kết quả trình duyệt/engine. Review HTML là sơ đồ kiểm tra bố cục độc lập, không phải UI gameplay cuối.
