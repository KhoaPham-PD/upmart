# NPC Animation Catalog — MVP 1 (Simple)
Owner muốn chuyển động đi bộ, nhận sản phẩm và biểu cảm nhưng xác nhận MVP không cần phức tạp. Tám nhóm là đề xuất triển khai đơn giản, không tạo gameplay mới hoặc yêu cầu 8 rig/clip riêng.

| Animation | Cách tối giản | Điều kiện / transition |
|---|---|---|
| Idle | pose loop nhẹ; neutral/happy variant | chờ; reduced motion dùng pose tĩnh |
| Walk | 1 gait loop, hướng theo path | đi qua, ghé quán, rời quán; không xuyên footprint |
| Order | gesture ngắn hoặc reuse idle/receive | đứng service point, có giao dịch visual hợp lệ |
| Serving | một motion tay barista loop/one-shot | minh họa phục vụ, không đồng hồ pha chế |
| Receive | đưa tay rồi bật prop cốc | cốc đúng tay/pose; chỉ biểu diễn sale đã xác nhận |
| Carry | reuse walk + cup prop | sau receive, di chuyển/rời quán |
| Sit | snap trang nhã sang seated pose | ghế trống, tiếp cận được; nếu không, rời quán |
| Drink | pose giữ ly hoặc 1 loop tay | seated pose; không cộng bonus |

Idle/walk/receive/seated pose là tối thiểu nên kiểm chứng trước. Order/serving có thể reuse; drink có thể pose; carry không cần clip mới. Nếu asset chưa nhất quán, giữ pose thay animation riêng. Speed/frames/FPS budget chưa chốt; không gắn tick logic hoặc doanh thu. Không thêm queue mechanic mới.
## Không thuộc MVP
Lip sync, facial rig, hội thoại NPC, dùng điện thoại, ragdoll/cloth/hair physics, procedural hand IK, animation chế biến từng món, riêng từng NPC, mood phức tạp. Offline chỉ settle kinh tế, không animation.
