import csv, math
from pathlib import Path
# deterministic 10-second ticks; shared traffic, shared storage, no recurring fees
TIERS=[(120,20,18),(1200,300,18),(4000,1000,18)]
def run(checks, prices=(5,7), days=90, start=100, expansion=False):
    cash=start; coffee=milk=sales=rev=spent=up=0; tier=0; carry=[0.,0.]; rows=[]; unlock=[]; last_help=-8640; help_count=0
    for t in range(days*8640):
        if t%(8640//checks)==0:
            if cash<2 and coffee==0 and t-last_help>=8640:
                coffee+=5; last_help=t; help_count+=1
            # restock before discretionary upgrades; target 2 black : 1 milk, 90 coffee + 30 milk
            limit=480 if expansion and tier>=1 else 120
            while coffee+milk<limit:
                if coffee<limit*3//4 and cash>=2 and (coffee<=3*milk or milk>=limit//4 or cash<3): cash-=2; spent+=2; coffee+=1
                elif milk<limit//4 and cash>=1 and coffee>0: cash-=1; spent+=1; milk+=1
                elif coffee<limit*3//4 and cash>=2: cash-=2; spent+=2; coffee+=1
                else: break
            if tier<len(TIERS) and sales>=TIERS[tier][1] and cash>=TIERS[tier][0]+100:
                cost=TIERS[tier][0]; cash-=cost; up+=cost; tier+=1; unlock.append(t/8640)
        # 16 total potential orders/hour, split 60/40; no artificial demand creation by menu toggle
        rates=[9.6*max(.25,min(1.5,1-.15*(prices[0]-5))),6.4*max(.25,min(1.5,1-.15*(prices[1]-7)))]
        cap=12 if tier==0 else 18
        scale=min(1,cap/sum(rates))
        for i in (t%2,1-t%2):
            carry[i]+=rates[i]*scale/360
            if carry[i]>=1:
                carry[i]-=1
                if coffee and (i==0 or milk):
                    coffee-=1; milk-=i; cash+=prices[i]; rev+=prices[i]; sales+=1
        assert min(cash,coffee,milk)>=0 and coffee+milk<=(480 if expansion and tier>=1 else 120) and cash==start+rev-spent-up
        if (t+1)%8640==0 and (t+1)//8640 in (1,7,30,90): rows.append([checks,(t+1)//8640,cash,sales,tier,coffee,milk,rev,spent,up,help_count])
    return rows,unlock
if __name__=='__main__':
    rows=[]
    for n in (1,2,4):
        r,u=run(n); rows+=r; print(n,u,r)
    with open(Path(__file__).with_name('economy_v02.csv'),'w') as f:
        w=csv.writer(f); w.writerow('checkins day cash sales tier coffee milk revenue supplies upgrades recovery'.split()); w.writerows(rows)
    for p in [(3,4),(5,7),(8,10)]: print('price',p,run(2,p,7)[0][-1])
    print('recovery',run(1,days=1,start=0)[0])
