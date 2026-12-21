# D.4 Responsive & Developer QA Matrix — v0.12
## 1. Design checks performed (16/12/2026)
`qa/check_responsive_design.py` đọc token layout, kiểm 7 viewport × 4 mode (S01, S03, S04/S06, S02/S07 dài) bằng số học; geometry CSV ghi vùng an toàn baseline 16, panel/sheet, plot bounding flat scale và tile size. Header/footer 44+44 chỉ là lower bound, không chứng minh fit chữ hoặc texture. Zoom 200% là CSS viewport giả định 640×360 từ 1280×720, không phải browser zoom đã đo. Contrast CSV tính ratio màu token phẳng với mục tiêu nội bộ 4.5:1 text thường, 3:1 focus; không chứng nhận accessibility thực, không test cạnh border/gradient/asset. Artwork khác token phải đo riêng. Không kiểm server/engine/browsers/device; script chỉ là phép tính layout & ledger mẫu. Tất cả runtime checks dưới đây **Not run**.
- Snapshot approved: 67 tiền, 40/120; phép tính 25/42/55, 40/27, 63/26/37, recovery full milk đúng; không chạy lại hay đổi simulation.
- PNG gốc giữ nguyên; gallery offline nhúng 11 ảnh từ IMAGE_FIX. Không sử dụng ảnh như game engine.
- Risk quan trọng: flat projected tile tại mobile nhỏ có thể <44px cả chiều cao/rộng; camera projection thực, sprite height và chọn ô cần technical spike/usability. Không thu hit target control để vượt QA.

## 2. Matrix viewport & accessibility
| Test ID | Given / When | Expected result | Phase / status |
|---|---|---|---|
| R01 | 320×568, S01 + mở 5 tool | 5 nút ≥44, không horizontal overflow; sheet scroll, close/CTA thấy; plot re-fit | Geometry checked; browser/device Not run |
| R02 | 390×844 safe area iOS/Android, sheet & keyboard | vùng an toàn thật, footer không che, input focus/scroll, draft giữ nguyên | Geometry checked baseline; device Not run |
| R03 | 844×390 landscape, build, rotate thiết bị | side khi đủ 55% scene; không khóa orientation; giữ draft/confirmed/pending | Geometry checked; engine Not run |
| R04 | 768×1024 tablet portrait, mở report/kho | sheet dài max 90dvh, sheet thường max 65dvh và chừa scene; close không commit | Geometry checked; device Not run |
| R05 | 1280×720, 1440×900 wide, panel mở | panel ≤360 & ≤40vw; plot không bị đè; HUD/toolbar nhìn thấy; body scroll | Geometry checked; browser/engine Not run |
| R06 | 1280×720 zoom 200% (CSS 640×360 giả định), text dài, số lớn, font fallback | short-height side proposal hoặc chọn layout hợp lệ; không clip số/CTA; khi không đủ ghi blocker, không mở camera mới | Geometry checked; actual zoom Not run |
| R07 | keyboard, focus modal/close/Escape, icon-only | target 44+, focus visible/restore, Enter trên CTA; Escape chỉ hủy draft, aria labels | Not run |
| R08 | reduced motion, font tải chậm, contrast actual | UI motion 0; NPC pose tối giản không đổi gameplay; text rõ; semantic không chỉ màu | Not run |
| R09 | S03 chạm ô góc/biên, drag và rotate, occlusion cây/mái | chọn đúng ô; cả 8×8 và entry accessible; không xuyên footprint; ghost/confirmed khác nhau | Blocker technical spike; Not run |
| R10 | S02/S07, full sheet; panel đổi hướng | scroll list đủ SKU/metrics; đóng về S01; không lost snapshot/draft hợp lệ | Not run |

## 3. Business acceptance (chưa thực thi server)
| ID | Scenario | Expected |
|---|---|---|
| B01 | Entry S00, retry, return offline 48h+ | grant once, settle completed hours, stock-limited; no fake wallet; report confirmed interval |
| B02 | S01 milk 0 coffee >0, rồi coffee 0 | đen vẫn bán nếu có coffee; hết coffee mới hết món; text indicator + Kho |
| B03 | S02 ghế 40 ví 67; plant 120; machine 11/20 | ghế Đặt thử, thiếu 53 vs locked nêu riêng; catalog entitlements; no charge |
| B04 | Preview ghế thứ ba → hủy | ví 67, 2 ghế confirmed; ghost removed; no debit |
| B05 | Overlap/outside/path blocked, invalid → reposition → commit | lý do, disable invalid; server version/ownership/cost/path; chỉ commit hợp lệ atomic; 27 nếu không xen |
| B06 | Move/stash/re-place owned; remove sole cart/ghế cuối | không charge/refund; owned vẫn tính; không phá service/seat requirement |
| B07 | S04 10 coffee,5 milk → S05 | 25 cost, 42 post wallet, 55/120 post stock; confirmed 67/40, cancel draft preserved |
| B08 | Draft negative/fraction, 0, full, thiếu tiền, stale | invalid không submit; thông tin rõ; refresh/reconfirm; no tự giảm/bỏ |
| B09 | Discard 5 milk; cancel rồi confirm | cancel unchanged; confirm exact qty/no refund; server reject preserves stock |
| B10 | S06 current 5/7 draft 6/7 | không đổi current; estimate sample 5.78/6.22 ly/h; bounds integer, only server pending + target hour |
| B11 | S07 sample report, zero interval, offline error | 63−26=37; wallet 67; 0 nếu confirmed, interval/stockout; no claim double, stale labelled |
| B12 | S08 0 cash, 120 milk, cooldown eligible | consent bỏ 5 → 5 coffee+115 milk, 0 cash; exact thiếu 2 chỗ thì bỏ 2; cancel unchanged |
| B13 | cooldown chưa hết, ví ≥2/kho toàn sữa | claim disabled/mốc server; consent discard đủ chỗ rồi mua; không nạp/pay CTA |
| B14 | Double tap, network timeout after confirm, retry | lock mutation; last confirmed, unknown not fail; query/retry same ID; no duplicate |
| B15 | STALE_VERSION và rejection, close panel khi pending | refresh/revalidate/reconfirm; no implicit charge/cancel; pending visible |
| B16 | Onboarding skip / open Kho; animation pause/offline | không forced buy/reward; NPC không mutate, no replay sale offline |
| B17 | P1 auth hết hạn/hidden/unavailable/visit | reauth/back Hub; permission server; read-only, không mua/chỉnh |
| B18 | Asset/camera: 1 cart + 2 stool, current and ghost; NPC clip | art pipeline & AN01–07; no new owned props; no income from animation |

## 4. Acceptance gate
- Owner RH01–RH06 review **design handoff**, trước TASK-005 pilot. Chỉ planning/spike được trao quyền ở mức này; implementation chính thức đợi technical/asset/QA gate (QD01–07).
- All runtime cases R01–R10/B01–B18 to be executed in implementation/playtest; failures cannot be marked passed by visual approval.
- D.4 QA checklist design: source references and screen IDs complete; shared components referenced; behavior, validation, error and permissions documented; proposed measurements vs approved direction distinct; critical open issues listed. No Figma source/variants or actual device screenshots. Handoff readiness: Ready with open questions for planning, Not ready for production.
