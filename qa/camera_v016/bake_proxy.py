"""Blender 4.3+ geometry-based 2:1 dimetric bake, intentionally NOT approved production art.
Run blender -b -t 6 -P qa/camera_v016/bake_proxy.py (from studio).
Same orthographic camera, light rig and world units for all rotations and poses.
"""
import bpy, math, json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from pathlib import Path
R=Path(__file__).resolve().parents[2]; OUT=R/'assets/camera_v016_proxy'; OUT.mkdir(exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=16;scene.cycles.use_denoising=False
scene.cycles.device='CPU';scene.render.resolution_x=512;scene.render.resolution_y=512;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA';scene.render.film_transparent=True
scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.62,.69,.72,1);scene.world.node_tree.nodes['Background'].inputs[1].default_value=.55
scene.view_settings.view_transform='AgX'
def mat(name,hex,metal=0,rough=.55):
 c=[int(hex[i:i+2],16)/255 for i in (0,2,4)]
 srgb=lambda u:u/12.92 if u<=.04045 else ((u+.055)/1.055)**2.4
 m=bpy.data.materials.new(name);m.diffuse_color=(*[srgb(v) for v in c],1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=m.diffuse_color;p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough;return m
wood=mat('Warm teak','BD7738');wood2=mat('Honey wood','E4A653');dark=mat('Dark trim','594029');roof=mat('Rust terracotta','A44D35');cream=mat('Warm ivory','F8DFAD');metal=mat('Coffee machine steel','CFD6D3',.5,.32);rubber=mat('Rubber','353634');coffee=mat('Coffee liquid','5C3421');skin=mat('Tan skin','E6AD75');hair=mat('Dark brown hair','543625');shirt=mat('Cream shirt','EAD5AB');pants=mat('Charcoal olive','4B5346');shoe=mat('Brown shoe','61402A');white=mat('Sole','D9C6A4');eyes=mat('Eye dark','2D2522');bag=mat('Crossbody leather','8D522B');black=mat('Knobs','242B29')
def empty(name,loc=(0,0,0),parent=None):
 o=bpy.data.objects.new(name,None);scene.collection.objects.link(o);o.parent=parent;o.location=loc;return o
def attach(o,name,m,parent):
 o.name=name;o.parent=parent;o.data.materials.append(m);return o
def cube(name,loc,dim,m,parent,bevel=.025,rotation=None):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=attach(bpy.context.object,name,m,parent);o.dimensions=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if rotation:o.rotation_euler=rotation
 if bevel:
  mod=o.modifiers.new('soft edge','BEVEL');mod.width=bevel;mod.segments=3
  mod=o.modifiers.new('weighted normals','WEIGHTED_NORMAL')
 return o
def ell(name,loc,dim,m,parent):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=loc);o=attach(bpy.context.object,name,m,parent);o.scale=dim
 for p in o.data.polygons:p.use_smooth=True
 return o
def cyl(name,loc,r,depth,m,parent,rot=None,r2=None):
 if r2 is None:bpy.ops.mesh.primitive_cylinder_add(vertices=32,radius=r,depth=depth,location=loc)
 else:bpy.ops.mesh.primitive_cone_add(vertices=32,radius1=r,radius2=r2,depth=depth,location=loc)
 o=attach(bpy.context.object,name,m,parent)
 if rot:o.rotation_euler=rot
 for p in o.data.polygons:p.use_smooth=True
 return o
def rod(name,a,b,r,m,parent):
 a,b=Vector(a),Vector(b);d=b-a;o=cyl(name,(a+b)/2,r,d.length,m,parent);o.rotation_euler=d.to_track_quat('Z','Y').to_euler();return o
def mesh(name,verts,faces,m,parent,bevel=.02):
 me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update();o=bpy.data.objects.new(name,me);scene.collection.objects.link(o);attach(o,name,m,parent)
 if bevel:
  mod=o.modifiers.new('edge softness','BEVEL');mod.width=bevel;mod.segments=3
  o.modifiers.new('weighted normals','WEIGHTED_NORMAL')
 return o
cart=empty('Cart proxy • single master geometry')
cube('cabinet',(0,0,.56),(1.62,.72,.68),wood,cart)
cube('counter',(0,0,.94),(1.82,.87,.12),wood2,cart)
cube('base',(0,0,.2),(1.66,.78,.13),dark,cart)
# Panels and slats, service side = +Y. Deliberately asymmetrical: machine right, cups left, handle at -X.
for y in [-.373,.373]:
 for i in range(11):cube('wood slat',(-.76+i*.152,y,.56),(.13,.025,.61),wood2 if i%3==0 else wood,cart,.009)
for x in (-.76,.76):
 for y in (-.34,.34):cube('post',(x,y,1.34),(.065,.065,.9),dark,cart,.012)
# Gabled roof along X
verts=[(-.95,-.5,1.79),(.95,-.5,1.79),(-.95,.5,1.79),(.95,.5,1.79),(-.95,0,2.13),(.95,0,2.13)]
mesh('gable roof',verts,[(0,1,5,4),(4,5,3,2),(0,4,2),(1,3,5),(0,2,3,1)],roof,cart,.028)
for y in (-.5,.5):
 cube('awning trim',(0,y,1.77),(1.92,.055,.12),cream,cart,.018)
 for i in range(10):ell('scallop',(-.855+i*.19,y,1.72),(.096,.048,.06),cream,cart)
# Two spoked wheels on +X axle ends ±Y plus smaller caster at -X.
for y in (-.42,.42):
 wheel=cyl('wheel rubber',(.57,y,.29),.29,.09,rubber,cart,(math.pi/2,0,0))
 for face in (-1,1):
  yy=y+face*.05
  cyl('rim',(.57,yy,.29),.25,.014,dark,cart,(math.pi/2,0,0))
  for j in range(8):
   ang=j*math.pi/4;rod('spoke',(.57,yy+face*.012,.29),(.57+.22*math.cos(ang),yy+face*.012,.29+.22*math.sin(ang)),.012,wood2,cart)
  cyl('hub',(.57,yy+face*.018,.29),.062,.025,wood2,cart,(math.pi/2,0,0))
for y in (-.29,.29):
 cyl('caster',(-.66,y,.105),.105,.075,rubber,cart,(math.pi/2,0,0))
cube('handle',(-.91,0,.86),(.38,.08,.07),dark,cart,.02)
cube('coffee machine',(.36,.015,1.135),(.46,.35,.28),metal,cart,.035)
cube('faceplate',(.36,.202,1.14),(.42,.03,.19),black,cart,.01)
for x in (.23,.46):cyl('dial',(x,.23,1.18),.04,.025,metal,cart,(math.pi/2,0,0))
rod('portafilter',(.36,.22,1.08),(.36,.37,1.08),.025,black,cart)
for x,y in [(-.51,.2),(-.28,.2),(-.42,-.14)]:
 for j in range(3):cyl('stacked cup',(x,y,1.035+j*.055),.052,.07,cream,cart,r2=.067)
# NPC proxy: single geometry root, asymmetric shoulder bag, separate articulation groups.
npc=empty('NPC proxy • same joint objects')
pelvis=empty('pelvis',(0,0,.86),npc)
ell('hips',(0,0,0),(.21,.155,.19),pants,pelvis)
ell('torso',(0,0,.27),(.255,.17,.31),shirt,pelvis)
cyl('collar',(0,0,.48),.095,.10,cream,pelvis)
ell('neck',(0,0,.53),(.075,.075,.12),skin,pelvis)
head=empty('head',(0,0,.79),pelvis)
ell('head',(0,.015,0),(.25,.225,.29),skin,head)
# Front local +Y; eyes, nose, blush details; visual proxy, not original likeness.
ell('hair cap',(0,-.045,.117),(.265,.24,.205),hair,head)
for x,z,y in [(-.16,.18,.11),(-.07,.22,.13),(.03,.23,.12),(.135,.19,.08)]:ell('hair curl',(x,y,z),(.105,.125,.12),hair,head)
for x in (-.095,.095):
 ell('ear',(x*2.43,0,-.015),(.059,.054,.081),skin,head)
 ell('eye white',(x,.206,.015),(.049,.023,.062),cream,head)
 ell('pupil',(x,.225,.012),(.022,.012,.039),eyes,head)
ell('nose',(0,.228,-.045),(.045,.048,.041),skin,head)
rod('mouth',(-.039,.192,-.113),(.039,.192,-.113),.011,bag,head)
# Crossbody strap, fixed handedness.
rod('strap',(-.20,.145,.48),(.19,.172,.03),.025,bag,pelvis)
cube('satchel',(.245,.055,.03),(.22,.16,.26),bag,pelvis,.045)
legs=[];arms=[]
for sign in (-1,1):
 hip=empty('hip',(.113*sign,0,-.03),pelvis)
 ell('thigh',(0,0,-.17),(.095,.102,.205),pants,hip)
 knee=empty('knee',(0,0,-.34),hip)
 ell('shin',(0,0,-.17),(.085,.09,.185),pants,knee)
 foot=empty('ankle',(0,0,-.34),knee)
 ell('shoe',(0,.043,-.075),(.106,.16,.075),shoe,foot)
 ell('sole',(0,.048,-.127),(.109,.162,.023),white,foot)
 legs.append((hip,knee,foot))
 shoulder=empty('shoulder',(.246*sign,0,.40),pelvis)
 ell('sleeve',(sign*.018,0,-.095),(.098,.105,.15),shirt,shoulder)
 elbow=empty('elbow',(sign*.02,0,-.19),shoulder)
 ell('forearm',(0,0,-.112),(.062,.065,.14),skin,elbow)
 ell('hand',(0,.015,-.239),(.062,.06,.075),skin,elbow)
 arms.append((shoulder,elbow))
# independent coffee world prop (not HUD).
cup=empty('Cup proxy independent')
cyl('takeaway cup',(0,0,.105),.065,.21,cream,cup,r2=.095)
cyl('sleeve',(0,0,.11),.077,.09,wood,cup,r2=.086)
cyl('lid',(0,0,.214),.10,.035,dark,cup)
cyl('coffee top',(0,0,.234),.075,.007,coffee,cup)
# Fixed 45° azimuth, 30° elevation: 2:1 ground projection.
target=Vector((0,0,1.04));d=7
bpy.ops.object.camera_add(location=target+Vector((d,d,d*math.sqrt(2)*math.tan(math.pi/6))))
cam=bpy.context.object;cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=512/(128*math.sqrt(2));scene.camera=cam
def light(name,loc,power,size,color):
 bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=color;o.rotation_euler=(Vector((0,0,.9))-o.location).to_track_quat('-Z','Y').to_euler()
light('Key',(-3,4,6),520,4,(1,.88,.74));light('Fill',(4,-3,3),280,4,(.75,.85,1));light('Rim',(-3,-4,5),380,3,(1,.94,.83))
def descendants(o):return [o]+[c for ch in o.children for c in descendants(ch)]
def visibility(root,show):
 for o in descendants(root):o.hide_render=not show
def project(p):
 v=world_to_camera_view(scene,cam,Vector(p));return [round(v.x*512,4),round((1-v.y)*512,4)]
def pose(i=None):
 # 4-frame controlled joint motion, not IK/foot-lock. Hips/limbs rotate in sagittal plane.
 phase=0 if i is None else [1,0,-1,0][i]
 pelvis.location.z=.86+(0 if i is None else [.0,.018,.0,.018][i])
 for j,(h,k,f) in enumerate(legs):
  v=phase*(1 if j==0 else -1)
  h.rotation_euler=(.35*v,0,0);k.rotation_euler=(-.18 if i is not None and (v<0 or (phase==0 and (j==i//2))) else 0,0,0);f.rotation_euler=(-h.rotation_euler.x-k.rotation_euler.x,0,0)
 for j,(s,e) in enumerate(arms):
  v=phase*(1 if j==0 else -1)
  s.rotation_euler=(-.30*v,0,(.09 if j==1 else -.09));e.rotation_euler=(.13 if i is not None else .06,0,0)
 bpy.context.view_layer.update()
 # correct root Z to keep the lowest sole point at z=0 (not world-distance foot lock).
 minz=min((o.matrix_world@Vector(v)).z for o in descendants(npc) if o.type=='MESH' and o.name.startswith('sole') for v in o.bound_box)
 pelvis.location.z-=minz;bpy.context.view_layer.update()
 return round(min((o.matrix_world@Vector(v)).z for o in descendants(npc) if o.type=='MESH' and o.name.startswith('sole') for v in o.bound_box),6)
renders=[]
def bake(name,root,angle,kind,frame=None):
 for o in (cart,npc,cup):visibility(o,o==root)
 root.rotation_euler.z=math.radians(angle if root!=npc else angle)
 ground=pose(frame) if root==npc else None
 bpy.context.view_layer.update()
 # Root geometry unchanged, render camera remains fixed. Actual ground registration computed from camera matrices.
 scene.render.filepath=str(OUT/(name+'.png'))
 bpy.ops.render.render(write_still=True)
 front=root.matrix_world.to_quaternion()@Vector((0,1,0))
 long_axis=root.matrix_world.to_quaternion()@Vector((1,0,0))
 renders.append({'id':name,'kind':kind,'rotationDegrees':angle,'walkFrame':frame,'rootGroundPx':project((0,0,0)),'frontUnitPx':project(front),'longAxisUnitPx':project(long_axis),'soleLowerBoundZ':ground,'path':name+'.png'})
# Cart master service front +Y; NPC local +Y. Map heading yaw for +X,+Y,-X,-Y.
for label,a in [('a',270),('b',0),('c',90),('d',180)]:bake('cart_'+label,cart,a,'cart')
dirs={'DR':0,'DL':-90,'UL':180,'UR':90}
for direction,a in dirs.items():
 bake('npc_idle_'+direction,npc,a,'idle')
 for i in range(4):bake('npc_walk_'+direction+'_'+str(i),npc,a,'walk',i)
bake('cup',cup,0,'prop')
# Persistent .blend with all three master objects + lights/camera; cart preview shown, NPC reset.
pose();npc.rotation_euler.z=0;cart.rotation_euler.z=math.radians(270)
for o in (cart,npc,cup):visibility(o,o==cart)
scene.render.filepath='//cart_a.png'
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'camera_proxy_master.blend'))
manifest={'version':'0.16','status':'geometry-proxy-only-not-active','camera':{'type':'orthographic','azimuthDeg':45,'elevationDeg':30,'orthoWidth':cam.data.ortho_scale,'canvasPx':[512,512],'density':2,'logicalGroundBasis':{'x':[64,32],'y':[-64,32]},'measuredGroundPx':project((0,0,0)),'coordinateMapping':'Game +X = Blender +Y; Game +Y = Blender +X','measuredXUnitPx':project((0,1,0)),'measuredYUnitPx':project((1,0,0))},'directions':dirs,'cartRotations':{'a':270,'b':0,'c':90,'d':180},'source':'Procedural Blender meshes, one master per cart/NPC/cup, not approved game artwork','renders':renders}
(OUT/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
