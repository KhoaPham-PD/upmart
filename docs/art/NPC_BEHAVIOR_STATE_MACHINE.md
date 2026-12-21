# NPC Behavior State Machine — visual only
Chỉ minh họa gameplay đã xác nhận. Không thêm queue engine, khách mới, công suất, thời gian phục vụ hoặc tỷ lệ hài lòng. Path/collision theo BUILDING_SYSTEM.md.

| State | Trigger / điều kiện | Transition / fallback |
|---|---|---|
| PassBy | scene hiển thị, pedestrian trang trí | walk → exit; ApproachService nếu visual sale phù hợp |
| ApproachService | path hợp lệ, sale confirmed để minh họa | đến điểm → Order/Idle; nếu path invalid → Exit |
| Order/Idle | tới điểm phục vụ | order gesture/idle → Serve/Receive; không khóa backend |
| Serve/Receive | presentation của sale confirmed | prop cốc + happy pose → Carry; render lỗi thì bỏ qua |
| Carry | visual receive hoàn tất | ghế reachable/trống → SitDrink; không có → Exit |
| SitDrink | ghế visual không trùng | seated/drink → Exit; layout đổi → safe reposition/Exit |
| Exit | path ra hợp lệ | despawn; không ghi coin |
| Reduced motion / hidden | giảm motion, app background, reload | pose/suppress decorative actors; settle độc lập |

Không bắt buộc 1 chuỗi cho mỗi sale nếu backlog lớn; view có thể chọn mẫu xác nhận theo tài nguyên và không replay offline backlog. Render event/order ID không tạo giao dịch; chỉ đọc snapshot/backend confirmed. Không cộng Coin từ callback clip, không trừ kho. Không ép NPC chờ UI/drag. Cơ chế server/event cụ thể TBD kiến trúc; bảng không phải API.
