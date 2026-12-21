import csv
from pathlib import Path

def run(checkins):
    coin, stock, sales, spent, revenue = 100,0,0,0,0
    upgrades=[]; rows=[]; interval=24//checkins
    for day in range(1,91):
        for _ in range(checkins):
            for name,price,threshold in [('machine',120,20),('kiosk',250,60),('shop',600,150)]:
                if name not in upgrades and sales>=threshold and coin>=price+20:
                    coin-=price;spent+=price;upgrades.append(name)
            buy=min(120-stock,coin//2);coin-=buy*2;stock+=buy
            sold=min(stock,6*interval);stock-=sold;sales+=sold;coin+=sold*5;revenue+=sold*5
        assert coin==100+revenue-2*(sales+stock)-spent
        assert min(coin,stock)>=0
        if day in (1,7,30,90):rows.append([checkins,day,coin,stock,sales,revenue,sales*3,spent,';'.join(upgrades)])
    return rows
if __name__=='__main__':
    with (Path(__file__).parent/'economy_simulation.csv').open('w',newline='') as f:
        w=csv.writer(f);w.writerow(['checkins_per_day','day','coin','stock','sales','revenue','gross_profit','upgrade_spend','upgrades']);w.writerows(r for c in (1,2,4) for r in run(c))
