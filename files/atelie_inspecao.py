"""Inspeção local, somente leitura. Blender 4.3+. Não instala dependências."""
bl_info = {"name": "Ateliê 3D • Inspeção", "version": (1, 1, 0),
           "blender": (4, 3, 0), "category": "Mesh",
           "location": "Vista 3D > N > Ateliê"}
import bpy
import bmesh
from mathutils import Vector


def inspect_mesh(obj):
    """Analisa a malha base. Não une nem apaga elementos."""
    bm = bmesh.new()
    try:
        bm.from_mesh(obj.data)
        bm.normal_update()
        gaps = sum(not e.is_manifold for e in bm.edges)
        loose = sum(not v.link_edges for v in bm.verts)
        flips = sum(e.is_manifold and not e.is_contiguous for e in bm.edges)
        dup = bmesh.ops.find_doubles(bm, verts=list(bm.verts), dist=0.00001)
        inverted = not (gaps or flips) and bm.calc_volume(signed=True) < 0
        return len(dup['targetmap']), gaps, loose, flips, inverted
    finally:
        bm.free()


def report(obj):
    dup, gaps, loose, flips, inverted = inspect_mesh(obj)
    fmt = lambda v: ' × '.join(f'{x:.4g}' for x in v)
    rows = [('Dimensões locais (unidades da cena)', fmt(obj.dimensions)),
            ('Escala', fmt(obj.scale)),
            ('Vértices na base', str(len(obj.data.vertices))),
            ('Pontos próximos • tolerância 0,00001', str(dup)),
            ('Arestas não manifold', str(gaps)),
            ('Vértices soltos', str(loose)),
            ('Arestas com orientação inconsistente', str(flips))]
    if any(abs(v-1) > .00001 for v in obj.scale):
        rows.append(('Confira a escala antes de chanfrar', 'Aula 09'))
    if dup or loose:
        rows.append(('Confira a seleção antes de M › By Distance', '11.3'))
    if gaps:
        rows.append(('Uma borda aberta pode ser intencional', '11.1'))
    if flips or inverted:
        rows.append(('Confira Face Orientation e o exterior', '11.2'))
    if obj.vertex_groups:
        groups = {g.index for g in obj.vertex_groups}
        arm = obj.find_armature()
        if arm:
            groups = {g.index for g in obj.vertex_groups if g.name in arm.data.bones
                      and arm.data.bones[g.name].use_deform}
        sums = [sum(g.weight for g in v.groups if g.group in groups)
                for v in obj.data.vertices]
        rows.extend([('Pesos • ossos deformadores' if arm else 'Pesos • todos os grupos',''),
                     ('Sem influência', str(sum(w < 1e-6 for w in sums))),
                     ('Soma fora de 1 ± 0,01', str(sum(abs(w-1) > .01 for w in sums)))])
    return rows


class ATELIE_OT_check(bpy.types.Operator):
    bl_idname = "atelie.verificar"
    bl_label = "Verificar meu exercício"
    bl_description = "Examina o objeto ativo em memória, sem corrigir ou enviar dados"

    @classmethod
    def poll(cls, context):
        obj = context.active_object
        return context.mode == 'OBJECT' and obj and obj.type == 'MESH'

    def execute(self, context):
        obj = context.active_object
        rows = report(obj)
        def draw(menu, ctx):
            for label, value in rows:
                row = menu.layout.row()
                row.label(text=label)
                row.label(text=value)
            menu.layout.label(text="Inspeção da malha base. Confira a intenção da peça.")
        context.window_manager.popup_menu(draw, title=obj.name, icon='MESH_DATA')
        return {'FINISHED'}


# Medidas em metros, tolerância em metros. O primeiro caso é a cena didática.
BENCH_CASES = {
    'LAB': ('Oficina', .44, .40, .45, .025),
    'A': ('Vitrine', .60, .32, .48, .030),
    'B': ('Vitrine revisada', .60, .32, .62, .030),
    'C': ('Projetor', .54, .38, .40, .030),
}


def bench_check(objects, case, depsgraph, scale=1.0):
    """Compara limites da geometria avaliada. Não depende dos nomes das peças."""
    if len(objects) != 5 or any(obj.type != 'MESH' for obj in objects):
        raise ValueError("Selecione cinco malhas separadas, um tampo e quatro pés.")
    bounds = []
    for obj in objects:
        evaluated = obj.evaluated_get(depsgraph)
        if not evaluated.data.vertices:
            raise ValueError("A seleção inclui uma malha vazia.")
        low = [float('inf')]*3
        high = [-float('inf')]*3
        world = evaluated.matrix_world
        for vert in evaluated.data.vertices:
            pt = world @ vert.co
            for k in range(3):
                low[k] = min(low[k], pt[k]*scale)
                high[k] = max(high[k], pt[k]*scale)
        bounds.append((obj.name, low, high))
    _, w, d, h, inset = BENCH_CASES[case]
    # With the tabletop horizontal, its XY area exceeds each leg's.
    bounds.sort(key=lambda b:(b[2][0]-b[1][0])*(b[2][1]-b[1][1]))
    name, low, high = bounds.pop()
    cx, cy = ((high[k] + low[k])/2 for k in (0,1))
    bottom = low[2]
    errors = []
    def verify(part, field, actual, target):
        if abs(actual-target) > .0010001:
            errors.append(f"{part} · {field} · {actual*1000:.1f} mm (alvo {target*1000:.1f})")
    for k, target in enumerate((w,d,.04)):
        verify(name, 'tamanho '+'XYZ'[k], high[k]-low[k], target)
    verify(name, 'altura do topo', high[2], h)
    corners = set()
    for leg, lo, hi in bounds:
        verify(leg, 'base', lo[2], 0)
        verify(leg, 'encontro com tampo', hi[2], bottom)
        signs = []
        for k, center in enumerate((cx,cy)):
            verify(leg, 'tamanho '+'XY'[k], hi[k]-lo[k], .05)
            plus = (lo[k]+hi[k])/2 > center
            signs.append(plus)
            gap = high[k]-hi[k] if plus else lo[k]-low[k]
            verify(leg, 'recuo '+'XY'[k], gap, inset)
        corners.add(tuple(signs))
    if len(corners) != 4:
        errors.append("Distribuição · confira se há um pé em cada canto.")
    return errors


class ATELIE_OT_bench(bpy.types.Operator):
    bl_idname = "atelie.conferir_banco"
    bl_label = "Conferir os quatro apoios"
    bl_description = "Confere medidas e recuos sem editar a cena"
    caso: bpy.props.EnumProperty(name="Pedido", items=[
        (k, v[0], "Conferir medidas de " + v[0]) for k,v in BENCH_CASES.items()])

    @classmethod
    def poll(cls, context):
        return context.mode == 'OBJECT'

    def invoke(self, context, event):
        return context.window_manager.invoke_props_dialog(self, width=380)

    def execute(self, context):
        unit = context.scene.unit_settings
        scale = unit.scale_length if unit.system != 'NONE' else 1.0
        try:
            issues = bench_check(context.selected_objects, self.caso,
                                 context.evaluated_depsgraph_get(), scale)
        except ValueError as e:
            self.report({'WARNING'},str(e))
            return {'CANCELLED'}

        def draw(menu, ctx):
            layout = menu.layout
            layout.label(text=BENCH_CASES[self.caso][0] + "  •  tolerância de 1 mm")
            if issues:
                for item in issues[:9]:
                    layout.label(text=item)
                if len(issues)>9:
                    layout.label(text=f"Mais {len(issues)-9} diferenças. Ajuste e teste novamente.")
            else:
                layout.label(text="As dimensões e posições testadas estão dentro da tolerância.")
            layout.label(text="Confira visualmente os contatos, o acabamento e a malha.")
        context.window_manager.popup_menu(draw, title="Ateliê 3D • Medidas", icon='DRIVER_DISTANCE')
        return {'FINISHED'}


class ATELIE_PT_check(bpy.types.Panel):
    bl_idname = "ATELIE_PT_check"
    bl_label = "Inspeção local"
    bl_space_type = 'VIEW_3D'
    bl_region_type = 'UI'
    bl_category = "Ateliê"

    def draw(self, context):
        self.layout.label(text="Selecione uma malha em Object Mode.")
        self.layout.operator("atelie.verificar")
        self.layout.separator()
        self.layout.label(text="Estúdio 01 · Tampo e 4 pés")
        self.layout.operator("atelie.conferir_banco")


def register():
    bpy.utils.register_class(ATELIE_OT_bench)
    bpy.utils.register_class(ATELIE_OT_check)
    bpy.utils.register_class(ATELIE_PT_check)


def unregister():
    bpy.utils.unregister_class(ATELIE_PT_check)
    bpy.utils.unregister_class(ATELIE_OT_check)
    bpy.utils.unregister_class(ATELIE_OT_bench)


if __name__ == "__main__":
    register()
