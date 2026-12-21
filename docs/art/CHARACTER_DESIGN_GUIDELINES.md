# Character Design Guidelines — Simple NPC Animation
16/12/2026 | Owner đã yêu cầu cartoon đồng nhất concept và MVP không có animation phức tạp. Art spec, không phải cơ chế mô phỏng mới.

- Thân hình cartoon stylized 3D, form tròn, tỷ lệ đầu 3–4 đầu ứng viên; chi tiết mặt ít, đọc được ở kích thước NPC nhỏ. Đa dạng tóc, trang phục, túi, tông da; không gắn hành vi tiêu dùng với nhóm tuổi/nghề.
- Một base silhouette/rig hoặc sprite family dùng chung. Biến thể tóc/áo/quần/màu (số lượng chưa khóa), tránh rig riêng từng NPC. Props cốc một điểm gắn tay, không physics/chất lỏng.
- Góc camera và hướng sáng nhất quán với môi trường. Ground contact không trượt; seated pose fit stool; tay nhận cốc gần service point; không nhảy anchor. Số hướng/pose tối thiểu khả thi sau benchmark.
- Mặt: trung tính + vui vẻ bằng pose/expression variant nếu đủ rõ; không facial rig, lip-sync, blendshape phức tạp, eye tracking.
- Chủ/quầy tự thao tác phục vụ qua một loop, không điều khiển avatar tay, không thêm staff management.
- Không sử dụng ảnh concept làm model/sprites. Asset production TASK-005; chọn rig/sprite bake ở TASK-006. Lưu nguồn hình/giấy phép và prompt.
