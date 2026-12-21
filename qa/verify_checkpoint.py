"""Verify an untouched checkpoint snapshot using only Python's standard library."""
from pathlib import Path
import hashlib,json,sys,base64
R=Path(__file__).resolve().parents[1]
def digest(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def checked(entry):
 p=R/entry['path']
 if not p.is_file() or not p.resolve().is_relative_to(R) or p.stat().st_size!=entry['size_bytes'] or digest(p)!=entry['sha256']:
  raise ValueError('Missing or changed file: '+entry['path'])
m=json.loads((R/'CHECKPOINT_MANIFEST.json').read_text())
paths=[e['path'] for e in m['files']]
assert len(paths)==len(set(paths)) and 'CHECKPOINT_MANIFEST.json' not in paths
for e in m['files']: checked(e)
lock=json.loads((R/'ART_LOCK.json').read_text())
for e in lock['files']: checked(e)
actual={p.relative_to(R).as_posix() for p in R.rglob('*') if p.is_file()}
extra=actual-set(paths)-{'CHECKPOINT_MANIFEST.json'}
if extra: print('Extra files outside snapshot (not checked):',sorted(extra))
def art(v):
 s=(R/'design'/f'CA_PHE_NHO_PLAYABLE_v{v}.html').read_text().split('const ART=',1)[1]
 return json.JSONDecoder().raw_decode(s)[0]
old,prev,new=map(art,('0.17','0.18','0.18.1'))
assert new['sources']['world']==old['sources']['world']
assert new['manifest']['frames']==old['manifest']['frames']
assert new['manifest']['scene']==prev['manifest']['scene']
assert new['sources']=={k:v for k,v in prev['sources'].items() if k!='motion'}
assert new['icons']==prev['icons']
assert base64.b64decode(new['sources']['world'].split(',',1)[1])==(R/'assets/technical_v015/atlas_world.png').read_bytes()
assert not any(k.startswith('motion.') for k in new['manifest']['frames'])
for f in ('core.js','server.js','motion.js'):
 assert (R/'prototype/v018'/f).read_bytes()==(R/'prototype/v0181'/f).read_bytes()
print(f'PASS: {len(paths)} snapshot files, {len(lock["files"])} art lock checks, active original NPC atlas and v0.18 park/HUD/core/server/controller unchanged.')

# v0.19 gate: compare approved v0.18.3 and review candidate to historical art baseline.
def read_bundle_art(name):
 text=(R/'design'/name).read_text().split('const ART=',1)[1]
 return json.JSONDecoder().raw_decode(text)[0]
approved=read_bundle_art('CA_PHE_NHO_PLAYABLE_WALK_REVIEW_v0.18.3.html')
candidate=read_bundle_art('CA_PHE_NHO_PLAYABLE_v0.19_REVIEW.html')
assert approved==candidate==new
for f in ('motion.js','npc_gait.js','articulated_walk.js'):
 assert (R/'prototype/v0183'/f).read_bytes()==(R/'prototype/v019'/f).read_bytes()
print('PASS: v0.19 ART payload and v0.18.3 approved motion scripts identical.')

candidate20=read_bundle_art('CA_PHE_NHO_PLAYABLE_v0.20_REVIEW.html')
diagnostic20=read_bundle_art('CA_PHE_NHO_DEVICE_QA_v0.20.html')
assert candidate20==diagnostic20==approved
for f in ('core.js','server.js','motion.js','npc_gait.js','articulated_walk.js'):
 assert (R/'prototype/v019'/f).read_bytes()==(R/'prototype/v020'/f).read_bytes()
print('PASS: v0.20 ART and original motion/domain/server exact; QA payload isolated in separate demo slot.')
