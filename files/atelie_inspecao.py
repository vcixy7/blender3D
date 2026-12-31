"""Inspeção local, somente leitura. Blender 4.3+. Não instala dependências."""
bl_info = {"name": "Ateliê 3D • Inspeção", "version": (1, 0, 0),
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


class ATELIE_PT_check(bpy.types.Panel):
    bl_idname = "ATELIE_PT_check"
    bl_label = "Inspeção local"
    bl_space_type = 'VIEW_3D'
    bl_region_type = 'UI'
    bl_category = "Ateliê"

    def draw(self, context):
        self.layout.label(text="Selecione uma malha em Object Mode.")
        self.layout.operator("atelie.verificar")


def register():
    bpy.utils.register_class(ATELIE_OT_check)
    bpy.utils.register_class(ATELIE_PT_check)


def unregister():
    bpy.utils.unregister_class(ATELIE_PT_check)
    bpy.utils.unregister_class(ATELIE_OT_check)


if __name__ == "__main__":
    register()
