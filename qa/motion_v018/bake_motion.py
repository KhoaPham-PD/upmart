"""Bake a coherent candidate rig from quarantined v0.16 geometry. No approved art overwritten.
Run: blender -b assets/camera_v016_proxy/camera_proxy_master.blend -t 8 -P qa/motion_v018/bake_motion.py
"""
import bpy,math,json,os
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from pathlib import Path
R=Path(__file__).resolve().parents[2]; OUT=R/'assets/motion_v018';OUT.mkdir(exist_ok=True)
S=bpy.context.scene;S.render.resolution_x=S.render.resolution_y=256;S.render.resolution_percentage=100
S.cycles.samples=8;S.cycles.use_denoising=False;S.render.film_transparent=True
# Source camera orthographic projection unchanged; 256px gives 64,32 logical basis.
cam=S.camera; npc=bpy.data.objects['NPC proxy • same joint objects'];cart=bpy.data.objects['Cart proxy • single master geometry'];cup=bpy.data.objects['Cup proxy independent'];pelvis=bpy.data.objects['pelvis']
legs=[tuple(bpy.data.objects[a+s] for a in ('hip','knee','ankle')) for s in ('','.001')]
arms=[tuple(bpy.data.objects[a+s] for a in ('shoulder','elbow','hand')) for s in ('','.001')]
def descendants(o):return [o]+[c for ch in o.children for c in descendants(ch)]
def visible(o,on):
 for c in descendants(o):c.hide_render=not on
visible(cart,False);visible(npc,True)
def project(p):
 v=world_to_camera_view(S,cam,Vector(p));return [round(v.x*256,5),round((1-v.y)*256,5)]
# stride of .5 ground tiles per full gait; stance half-cycle preserves absolute planted ankle.
N=8;STRIDE=.5; L=.34; BASE=.15
def foot(p):
 p=p%1
 if p<.5:return [.125-STRIDE*p,BASE,True]
 u=(p-.5)*2;return [-.125+.25*(u*u*(3-2*u)),BASE+.105*math.sin(math.pi*u),False]
def leg(j,y,z):
 h,k,f=legs[j];h.rotation_euler=(0,0,0);k.rotation_euler=(0,0,0);f.rotation_euler=(0,0,0)
 dy=y;dz=h.location.z+pelvis.location.z-z;d=math.hypot(dy,dz)
 assert d<2*L+1e-5,(dy,dz,d)
 a=math.atan2(dy,dz);b=math.acos(min(1,d/(2*L)))
 h.rotation_euler.x=a+b;k.rotation_euler.x=-2*b;f.rotation_euler.x=-h.rotation_euler.x-k.rotation_euler.x
def pose(kind,i):
 p=i/N if i is not None else 0
 seated=kind=='seated';walking=kind in ('walk','carry');holding=kind in ('carry','receive','seated','hold')
 pelvis.location=(0,0,.48 if seated else .82+(.012*math.cos(4*math.pi*p) if walking else 0))
 stance=[]
 for j in range(2):
  q=(p+j*.5)%1
  y,z,on=foot(q) if walking else ((.27 if seated else 0),BASE,True)
  leg(j,y,z);stance.append(on)
 for j,(a,b,h) in enumerate(arms):
  a.rotation_euler=(.24*math.sin(2*math.pi*(p+j*.5)) if walking else .06,0,(-.06 if j==0 else .06))
  b.rotation_euler=(.17,0,0)
  if holding and j==0:
   a.rotation_euler=(.50 if kind!='receive' else .82,0,-.04);b.rotation_euler=(.95 if kind!='receive' else .55,0,0)
 visible(cup,holding);bpy.context.view_layer.update()
 if holding:
  h=arms[0][2];palm=h.matrix_world.translation;front=npc.matrix_world.to_quaternion()@Vector((0,1,0))
  cup.location=palm+front*.075+Vector((0,0,-.085));cup.rotation_euler=(0,0,npc.rotation_euler.z)
  # cup slightly smaller for hand-held appearance
  cup.scale=(.72,.72,.72);bpy.context.view_layer.update()
 return stance
out=[]
def bake(kind,d,yaw,i=None):
 npc.rotation_euler.z=math.radians(yaw);bpy.context.view_layer.update()
 stance=pose(kind,i)
 name=f'{kind}_{d}'+('' if i is None else f'_{i}')
 origin=project((0,0,0));feet=[]
 for j,(_,_,f) in enumerate(legs):
  loc=f.matrix_world.translation;sole=loc+Vector((0,0,-BASE))
  # ankle's actual horizontal coordinate + shoe sole bottom proxy (true sole ellipsoid min z).
  ground=project(sole);feet.append({'world':[round(v,6) for v in sole], 'pixel':ground,'stance':stance[j]})
 hp=project(pelvis.matrix_world.translation)
 S.render.filepath=str(OUT/(name+'.png'));bpy.ops.render.render(write_still=True)
 out.append({'id':name,'file':name+'.png','kind':kind,'direction':d,'frame':i,'root':origin,'feet':feet,'hip':hp})
 if len(out)%4==0:print('BAKED',len(out),flush=True)
dirs={'dr':0,'dl':-90,'ul':180,'ur':90}
# Prioritize walking and holding states. Four idle/receive/seat per direction.
for d,yaw in dirs.items():
 for kind in ('walk','carry'):
  for i in range(N):bake(kind,d,yaw,i)
 for kind in ('idle','receive','hold','seated'):bake(kind,d,yaw)
# Source file preserved with the new joint pose; script regenerates all baked frames from v0.16 source.
pose('idle',None);npc.rotation_euler.z=0;S.render.filepath='//idle_dr.png'
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'motion_candidate.blend'))
(OUT/'bake_metadata.json').write_text(json.dumps({'version':'0.18','status':'candidate-not-approved-production-art','resolution':256,'framesPerCycle':N,'strideTiles':STRIDE,'directions':dirs,'frames':out},indent=2))
print('DONE',len(out),flush=True)
