"""Independent Python reference for spec v0.4 hourly settle against unchanged JS.
Fixture parity uses UTC end-hour parity and documented epsilon; not a claim of old simulation strategy equivalence."""
import json,subprocess,math,random
from pathlib import Path
R=Path(__file__).resolve().parents[2];rng=random.Random(18)
cases=[]
for p in range(3,9):
 for q in range(4,11):
  for parity in (0,1):
   cases.append({'black':p,'milk':q,'start':parity,'hours':48,'coffee':rng.randrange(1,61),'dairy':rng.randrange(0,45),'rate':12})
for i in range(8):
 cases.append({'black':rng.randrange(3,9),'milk':rng.randrange(4,11),'start':i%2,'hours':2160,'coffee':50,'dairy':20,'rate':18})
def ref(a):
 b,m=a['coffee'],a['dairy'];cash=100;rev=cogs=soldb=soldm=lost=0;carry=[0.,0.]
 p=[a['black'],a['milk']];d=[9.6*math.exp(-.48*(p[0]-5)),6.4*math.exp(-.36*(p[1]-7))];scale=min(1,a['rate']/sum(d));d=[x*scale for x in d]
 for t in range(a['start']+1,a['start']+a['hours']+1):
  count=[]
  for i in (0,1):
   due=carry[i]+d[i];n=math.floor(due+1e-10);carry[i]=max(0,due-n);count.append(n)
  for i in ([0,1] if t%2==0 else [1,0]):
   n=min(count[i],b,m if i else count[i]);lost+=count[i]-n;b-=n;m-=n*i
   cash+=n*p[i];rev+=n*p[i];cogs+=n*(2+i)
   if i:soldm+=n
   else:soldb+=n
 return [cash,b,m,rev,cogs,soldb,soldm,lost,a['start']+a['hours']]
js="""const C=require('./prototype/v0182/core');const fs=require('fs');let cases=JSON.parse(fs.readFileSync(0,'utf8'));process.stdout.write(JSON.stringify(cases.map(a=>{let s=C.starter(a.start*C.HOUR);s.prices={black:a.black,milk:a.milk};s.rate=a.rate;s.stock={coffee:[{qty:a.coffee,cost:2}],milk:[{qty:a.dairy,cost:1}]};s=C.settle(s,(a.start+a.hours)*C.HOUR);let v=C.view(s,(a.start+a.hours)*C.HOUR);return [v.cash,v.inventory.coffee,v.inventory.milk,v.report.revenue,v.report.cogs,v.report.black,v.report.milk,v.report.stockouts,v.lastHour]})));"""
out=json.loads(subprocess.check_output(['node','-e',js],input=json.dumps(cases).encode(),cwd=R))
# Each fixture seeds stock as a test harness, not normal gameplay grants.
errors=[{'case':a,'python':ref(a),'js':b} for a,b in zip(cases,out) if ref(a)!=b]
report={'scope':'Independent Python vs JS settlement kernel, all 42 price combinations x two hour parities + eight 90-day fixtures. Synthetic stock fixture. Old v0.3 simulation policy and absolute parity/epsilon differences are not compared as identical strategies.','cases':len(cases),'passed':len(cases)-len(errors),'failures':errors}
(R/'qa/prototype_v0182/economy_parity_qa.json').write_text(json.dumps(report,indent=2));print('Parity',report['passed'],'/',report['cases'])
assert not errors
