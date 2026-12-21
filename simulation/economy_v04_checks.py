"""Reference tests, not production. Run from any directory."""
from economy_v03 import run
import csv
from pathlib import Path

def recover(c,m,cash,cap,now,last,confirm=False):
    if c or cash>=2 or now-last<24: return c,m,last,False
    drop=max(0,c+m+5-cap)
    if drop and not confirm:return c,m,last,False
    return c+5,m-drop,now,True

def main():
    tests=0
    for cap in (120,600):
      for m in range(cap+1):
       for cash in (0,1):
        c,m2,last,ok=recover(0,m,cash,cap,24,0,True)
        assert ok and c==5 and 0<=m2<=m and c+m2<=cap
        assert not recover(0,m2,cash,cap,24,last,True)[3]
        assert not recover(0,m,cash,cap,23,0,True)[3]
        tests+=3
    assert not recover(0,120,0,120,24,0)[3]
    assert not recover(0,0,2,120,24,0,True)[3]
    assert not recover(1,0,0,120,24,0,True)[3]
    tests+=3
    rows=[]
    for n in (1,2,4):
      for prices in ((5,7),(3,4),(8,10),(6,6)):
       r,marks=run(n,prices=prices,decor=False)
       for z in r:
        assert z[2]==100+z[8]-z[9]-z[10]
        rows.append([n,*prices,z[1],z[2],z[3],min(9360,max(0,z[2]-1200)) if 'shop' in marks and marks['shop']<=z[1] else 0])
        tests+=1
    with (Path(__file__).parent/'economy_v04_sensitivity.csv').open('w') as f:
      w=csv.writer(f);w.writerow(['checkins','black_price','milk_price','day','cash','sales','optional_catalog_spend_upper_bound']);w.writerows(rows)
    print('Assertions groups passed:',tests)
    print('Baseline day90:',[r for r in rows if r[1:4]==[5,7,90]])
    print('Static price sensitivity only; dynamic strategy and server equivalence pending.')
if __name__=='__main__':main()
