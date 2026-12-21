from pathlib import Path
import json,math
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
R=Path(__file__).resolve().parents[1]
M=json.loads((R/'assets/calibration/manifest.v0.14.1.json').read_text())['assets']
for name in ['Regular','Bold']:pdfmetrics.registerFont(TTFont(name,f'/usr/share/fonts/truetype/noto/NotoSans-{name}.ttf'))
W,H=1200,850; out=R/'design/ASSET_CALIBRATION_REVIEW_v0.14.1.pdf';c=canvas.Canvas(str(out),pagesize=(W,H));c.setTitle('Cà Phê Nhỏ - Asset Calibration v0.14.1')
cream='#F5F0E5'; ink='#27392F'; green='#47664B'; muted='#666D61'; white='#FFFCF5'; line='#D9C8AA'
ims={k:ImageReader(str(R/a['path'])) for k,a in M.items()}
def fill(col):c.setFillColor(HexColor(col))
def st(col):c.setStrokeColor(HexColor(col))
def txt(x,y,t,s=18,b=False,col=ink):fill(col);c.setFont('Bold' if b else 'Regular',s);c.drawString(x,y,t)
def center(x,y,t,s=16,b=False,col=ink):fill(col);c.setFont('Bold' if b else 'Regular',s);c.drawCentredString(x,y,t)
def rect(x,y,w,h,col=white,r=18):fill(col);c.roundRect(x,y,w,h,r,fill=1,stroke=0)
def header(i,title,sub):
 fill(cream);c.rect(0,0,W,H,fill=1,stroke=0);txt(48,800,'CÀ PHÊ NHỎ / ART LAB',15,True,green);txt(48,744,title,35,True);txt(48,710,sub,17,False,muted);st(line);c.line(48,49,1152,49);txt(48,23,'TASK-005B • v0.14.1 • Mẫu thử, không phải asset runtime',13,False,muted);txt(1090,23,f'{i} / 4',13,True,green)
def sprite(k,i,cx,cy,maxw,maxh,anchor=False):
 a=M[k];b=a['cells'][i]['bbox'];w,h=a['dimensionsPx'];l,t,r,d=b;sc=min(maxw/(r-l),maxh/(d-t))
 x=cx-(l+r)*sc/2;y=cy-(h-d)*sc if anchor else cy-(h-(t+d)/2)*sc
 # Clip source cell only; use original embedded image bytes.
 c.saveState();sx,sy,ex,ey=a['cells'][i]['sourceRect'];p=c.beginPath();p.rect(x+sx*sc,y+(h-ey)*sc,(ex-sx)*sc,(ey-sy)*sc);c.clipPath(p,stroke=0,fill=0);c.drawImage(ims[k],x,y,w*sc,h*sc,mask='auto');c.restoreState()
def group(k,labels,y,caption):
 rect(48,y,1104,272);txt(69,y+237,caption,20,True)
 for i,label in enumerate(labels):
  x=69+i*269;rect(x,y+44,250,177,'#ECECE2',12);sprite(k,i,x+125,y+133,226,160);center(x+125,y+18,label,15,False,muted)
header(1,'Chuyển động NPC','Các frame đi bộ và tư thế riêng lẻ, cùng mẫu nhân vật đã được duyệt.')
group('walk',['Contact A','Passing A','Contact B','Passing B'],405,'Đi bộ - 4 frame thử, 1 hướng, 6 FPS minh họa')
group('actions',['Đứng chờ','Đưa tay nhận ly','Cầm ly','Ngồi uống'],114,'Tương tác - 4 pose, có biến thể biểu cảm')
txt(48,79,'Ly ở pose cầm/ngồi là chi tiết gắn liền ảnh; chưa có prop rời hoặc rig. Xem HTML để chạy thử.',14,False,muted);c.showPage()
header(2,'Bốn hướng nhìn','Nguồn xoay thử; không xác nhận hình học 90° hoặc projection thật của từng ảnh.')
group('npc_directions',['Xuống phải','Xuống trái','Lên trái','Lên phải'],405,'NPC - 4 hướng idle')
group('cart_directions',['View A','View B','View C','View D'],114,'Xe cà phê - 4 góc nhìn ứng viên')
txt(48,79,'Các mặt bên/sau xe đứng gần trực diện, chưa cùng camera 2:1. Cảnh thử giữ nguyên xe A đã duyệt.',14,False,muted);c.showPage()
header(3,'Icon & môi trường công viên','Asset thử thêm cho phạm vi MVP có sẵn, không mở ngành nghề, SKU hoặc quy tắc mới.')
rect(48,369,1104,312);txt(69,642,'Cảnh quan ngoài plot',21,True)
for i,label in enumerate(['Cây công viên','Bồn hoa','Đèn LED Việt Nam','Ghế công cộng']):
 x=69+i*269;rect(x,405,250,215,'#E8ECDD',12);sprite('lamp_vn' if i==2 else 'environment',0 if i==2 else i,x+125,513,225,188);center(x+125,384,label,15)
rect(48,105,1104,242);txt(69,311,'HUD, nguyên liệu và sản phẩm',21,True)
for i,label in enumerate(['Xây dựng','Mua sắm','Kho','Menu','Báo cáo','Cà phê','Sữa','CF đen','CF sữa']):
 x=66+i*121;rect(x,160,110,122,'#ECECE2',12);sprite('icons',i,x+55,221,95,105);center(x+55,137,label,13)
txt(48,77,'Chưa có trạng thái disabled/selected và kiểm độ đọc trên thiết bị thật. Ghế công cộng không tương tác.',14,False,muted);c.showPage()
header(4,'Bố cục & kiểm tra tỷ lệ','Sơ đồ ghép asset ở lưới 8×8, 1 xe 2×1, 2 ghế 1×1. Không phải ảnh UI gameplay cuối cùng.')
rect(48,83,1104,600)
ox,oy=600,593;tw,th=86,43
def cell(x,y):return ox+(x-y)*tw/2,oy-(x+y)*th/2
for k in range(15):
 for i in range(8):
  j=k-i
  if 0<=j<8:
   x,y=cell(i,j);p=c.beginPath();p.moveTo(x,y+th/2);p.lineTo(x+tw/2,y);p.lineTo(x,y-th/2);p.lineTo(x-tw/2,y);p.close();fill('#D6B69C' if (i,j) in [(2,3),(3,3),(2,5),(4,5)] else '#E3C7B1');st('#BC9F87');c.drawPath(p,fill=1,stroke=1)
for k,i,x,y,w,h in [('cart',0,2.5,3,180,186),('stool',0,2,5,66,53),('stool',0,4,5,66,53),('actions',2,0,3,110,133)]:
 px,py=cell(x,y);sprite(k,i,px,py,w,h,True)
sprite('environment',0,216,456,236,215,True);sprite('environment',3,1000,442,164,100,True);sprite('environment',1,230,233,125,95,True);sprite('lamp_vn',0,1010,235,88,183,True)
txt(75,138,'Grid 128×64 (target) | BBox nền 1,997:1 | 24 kiểm tra logic JS đạt',19,True)
txt(75,108,'Chưa chạy Chromium thực; chưa đo seam, chân/ghế, frame time, thiết bị hoặc quyền thương mại.',15,False,muted);c.showPage();c.save();print(out)
