import {core} from './domain.js';
// Pure display / preview only. A successful hint does NOT authorize a purchase.
export const catalog=core.CATALOG;
export const format=n=>Number(n).toLocaleString('vi-VN');
export const cash=n=>format(n)+' tiền';
export const errors={NOTHING_TO_COLLECT:'Chưa có tiền chờ thu.',INSUFFICIENT_CASH:'Không đủ tiền.',CAPACITY:'Kho không đủ chỗ.',LOCKED:'Chưa đạt điều kiện mở khóa.',LIMIT:'Đã đạt giới hạn sở hữu.',OUT_OF_BOUNDS:'Vật thể nằm ngoài đất.',OVERLAP:'Vật thể chồng lên nhau.',PATH_BLOCKED:'Cần giữ lối vào, lối phục vụ và ghế tiếp cận.',INVALID_PRICE:'Giá không hợp lệ.',STALE_VERSION:'Dữ liệu vừa thay đổi. Hãy kiểm tra và xác nhận lại.',RECOVERY_LOCKED:'Chưa đủ điều kiện nhận hỗ trợ.',INVALID_QUANTITY:'Nhập số lượng nguyên hợp lệ.',CONFIRM_DISCARD:'Cần xác nhận số sữa phải bỏ.',INVALID_DISCARD:'Số lượng bỏ không hợp lệ.',INVALID_REQUEST:'Yêu cầu không hợp lệ.',INVALID_COMMAND:'Thao tác không hợp lệ.',INVALID_SKU:'Vật phẩm không hợp lệ.',UNKNOWN_ITEM:'Không tìm thấy vật phẩm.',INVALID_LAYOUT:'Vị trí vật phẩm không hợp lệ.',INSUFFICIENT_STOCK:'Không đủ nguyên liệu.',INVALID_TIME:'Thời gian không hợp lệ.',REQUEST_ID_CONFLICT:'Mã yêu cầu đã được sử dụng.',NETWORK:'Mất kết nối. Dữ liệu có thể đã cũ.',UNKNOWN_OUTCOME:'Chưa rõ kết quả. Hãy thử lại cùng yêu cầu.',PENDING_STORAGE:'Không thể lưu mã yêu cầu an toàn. Chưa gửi yêu cầu mới hoặc cần thử lại giao dịch cũ.',DEMO_FAILURE:'Không thể thực hiện thao tác demo.'};
export const message=code=>errors[code]||'Không thực hiện được.';
export const quoteDemand=(p,rate)=>core.demand(p,rate);
export const unlockHint=(s,sku)=>core.unlock(s,sku);
export function placementHint(s,g){try{core.preview(s,g);return null}catch(e){return message(e.code)}}
