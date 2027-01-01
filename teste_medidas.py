"""No Blender em segundo plano, valida as métricas e não grava nenhuma cena."""
import bpy
import runpy
from pathlib import Path
root=Path(__file__).resolve().parent/'files'
api=runpy.run_path(str(root/'atelie_inspecao.py'))
api['register']()
assert 'DRIVER_DISTANCE' in bpy.types.UILayout.bl_rna.functions['label'].parameters['icon'].enum_items.keys()
for f in ['Banco_Oficina','06_Banco']:
    bpy.ops.wm.open_mainfile(filepath=str(root/(f+'.blend')),use_scripts=False)
    table=bpy.data.objects['Assento']
    legs=[o for o in bpy.context.scene.objects if o.name.startswith('Perna')]
    obs=[table]+legs
    def check(case):
        bpy.context.view_layer.update()
        return api['bench_check'](obs,case,bpy.context.evaluated_depsgraph_get())
    errors=check('LAB')
    print(f,errors)
    if f=='Banco_Oficina':
        assert len(errors)==3
        for leg in legs:
            leg.dimensions.z=.41
            leg.location.z=.205
        assert not check('LAB')
    else:
        assert not errors
        assert api['report'](table)
        for code in ['A','B','C']:
            _,w,d,h,gap=api['BENCH_CASES'][code]
            table.dimensions=(w,d,.04)
            table.location.z=h-.02
            for j,leg in enumerate(legs):
                leg.dimensions=(.05,.05,h-.04)
                leg.location=((1 if j%2 else -1)*(w/2-.025-gap),
                              (1 if j//2 else -1)*(d/2-.025-gap),(h-.04)/2)
            assert not check(code),check(code)
            legs[0].location.x+=.0008
            assert not check(code)
            legs[0].location.x+=.001
            assert len(check(code))==1
            legs[0].location=legs[1].location
            assert len(check(code))==1 and 'canto' in check(code)[0]
            print('OK',code)
api['unregister']()
print('MEDIDAS OK')
