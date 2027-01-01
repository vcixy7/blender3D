"""Auditoria das 12 cenas em Blender, sem gravar nenhum arquivo."""
import bpy, math
from pathlib import Path
from bpy_extras.object_utils import world_to_camera_view
files=Path(__file__).resolve().parent/'files'
for n in range(1,7):
 for variant in ['A','B']:
  filename=files/f'Producao_{n:02d}_{variant}.blend'
  bpy.ops.wm.open_mainfile(filepath=str(filename),use_scripts=False)
  scene=bpy.context.scene;ob=scene.objects
  assert scene['atelie_lab']==n and scene.camera is not None
  assert not list(bpy.utils.blend_paths(absolute=True,packed=False)),list(bpy.utils.blend_paths(absolute=True,packed=False))
  b=variant=='B'
  def close(a,t):return abs(a-t)<.0001
  if n==1:
   body=ob['Carcaca'];assert all(close(x,y) for x,y in zip(body.dimensions,(1.94,.63,1.1)))
   assert all(close(v,1) for v in body.scale)==b
   assert close(body.modifiers['Acabamento'].width,.075)
  elif n==2:
   c=scene.camera
   assert (c.data.lens,c.location.y)==((75,-1950) if b else (21,-546))
   geo=[tuple(v.co) for v in ob['Rosto • planos'].data.vertices]
   if b:assert geo==initial
   else:initial=geo
  elif n==3:
   rough=[bpy.data.materials[f'Verniz_{j}'].node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value for j in (1,2,3)]
   assert all(close(x,y) for x,y in zip(rough,[.12,.38,.72] if b else [.12]*3))
  elif n==4:
   obj=ob['B_Pele']
   assert all(close(sum(g.weight for g in v.groups),1) for v in obj.data.vertices)
   grad=sum(1 for v in obj.data.vertices if any(.01<g.weight<.99 for g in v.groups))
   assert (grad>0)==b
   assert obj.data.shape_keys.key_blocks['Volume_ensaio'].mute
   assert any(close(v.co.z,0) for v in obj.data.vertices)
   for f in [1,19,37,55,72]:
    scene.frame_set(f)
    m=obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    assert len(m.vertices)==352 and all(math.isfinite(x) for v in m.vertices for x in v.co)
  elif n==5:
   for prefix in ['Moldura_','Vidro_','Etiqueta_','Coroa_']:
    assert close(ob[prefix+'4'].location.x,1 if b else 1.18)
  elif n==6:
   values=[]
   for f in [23,24,25,26]:
    scene.frame_set(f);values.append(world_to_camera_view(scene,scene.camera,ob['Pacote'].matrix_world.translation).x)
   print('X na tela',values,tuple(round(math.degrees(i),3) for i in scene.camera.rotation_euler))
   assert values[0]<values[1] and (values[2]<values[3])==b
  print('VERIFICADO',filename.name)
print('LABS OK')
