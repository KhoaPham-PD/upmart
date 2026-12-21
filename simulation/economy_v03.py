import math,csv,itertools
from pathlib import Path
# Hourly deterministic model; fractional demand carried, unserved orders lost.
def run(n, warehouse=600, fee=450, prices=(5,7), days=90, start=100, machine=True, decor=True):
 cash=start;c=m=rev=spend=invest=sales=help_units=0; cap=120; tier=0; marks={}; rows=[]; carry=[0.,0.]; sold=[0,0]; last=-24; deco=0
 for h in range(days*24):
  if h%(24//n)==0:
   if cash<2 and c==0 and h-last>=24 and c+m<=cap-5: c+=5;help_units+=5;last=h
   # reserve operating capital before investment; target recipe mix 5:2
   target=cap*5//7; mt=cap-target
   while c+m<cap:
    if c<target and cash>=2 and (c<=2.5*m or m>=mt or cash<3): c+=1;cash-=2;spend+=2
    elif m<mt and cash>=1 and c>0: m+=1;cash-=1;spend+=1
    elif c<target and cash>=2: c+=1;cash-=2;spend+=2
    else: break
   for key,cost,threshold in [('machine',120,20),('warehouse',fee,100),('kiosk',3500,600),('shop',14000,3000)]:
    if key in marks or (key=='machine' and not machine): continue
    if key=='warehouse' and cap==warehouse: continue
    if key=='kiosk' and 'warehouse' not in marks: continue
    if key=='shop' and 'kiosk' not in marks: continue
    if sales>=threshold and cash>=cost+cap*2:
     cash-=cost;invest+=cost;marks[key]=h/24
     if key=='warehouse': cap=warehouse
   # optional repeatable cosmetic purchases, scenario only, no gameplay effect
   if decor and 'shop' in marks and cash>=cap*2+3000 and h%24==0:
    cash-=3000;invest+=3000;deco+=1
  rates=[9.6*math.exp(-.48*(prices[0]-5)),6.4*math.exp(-.36*(prices[1]-7))]
  scale=min(1,(18 if 'machine' in marks else 12)/sum(rates))
  for i in (h%2,1-h%2):
   carry[i]+=rates[i]*scale; q=int(carry[i]);carry[i]-=q
   q=min(q,c,m if i else c);c-=q;m-=q*i;cash+=q*prices[i];rev+=q*prices[i];sales+=q;sold[i]+=q
  assert cash==start+rev-spend-invest and min(c,m,cash)>=0 and c+m<=cap
  if h%24==23 and (h+1)//24 in (1,7,30,90): rows.append([n,(h+1)//24,cash,sales,*sold,c,m,rev,spend,invest,deco,help_units])
 return rows,marks
if __name__=='__main__':
 out=Path(__file__).parent
 def write(name,head,rows):
  with (out/name).open('w') as f: w=csv.writer(f);w.writerow(head.split());w.writerows(rows)
 rows=[];ms=[];s=[]
 for size,fee in itertools.product((480,600,720),(250,450,900)):
  runs=[run(n,size,fee) for n in (1,2,4)]; a,b,c=[r[0][-1] for r in runs];s.append([size,fee,a[2],b[2],c[2],round(c[3]/a[3],3),runs[1][1].get('shop')]);
  if (size,fee)==(600,450):
   for n,(r,m) in zip((1,2,4),runs): rows+=r;ms.append([n,*[m.get(k) for k in ('machine','warehouse','kiosk','shop')]])
 write('economy_v03.csv','checkins day cash sales black milk coffee milk_stock revenue supplies investment decor recovery_units',rows);write('milestones_v03.csv','checkins machine warehouse kiosk shop',ms);write('warehouse_v03.csv','capacity fee casual_cash regular_cash active_cash active_casual_sales regular_shop_day',s)
 p=[]
 for x,y in itertools.product(range(3,9),range(4,11)):
  r,_=run(2,prices=(x,y),decor=False);z=r[-1];p.append([x,y,z[8],z[9],z[2],z[3]])
 write('price_v03.csv','black_price milk_price revenue supplies cash sales',p)
 print(rows,ms,s);print('best cash',max(p,key=lambda x:x[4]));print('no decor',[run(n,decor=False)[0][-1] for n in (1,2,4)]);print('machine AB',run(2,machine=False)[0][-1],run(2)[0][-1]);print('recovery',run(1,start=0,days=1))
