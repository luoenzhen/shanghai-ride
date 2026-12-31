"""Helpers: MakeHuman characters (CC0) through MPFB inside headless Blender."""
import bpy, os, math
from mathutils import Vector, Matrix
A = "/home/claude/w/mha"
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.extensions.repos
bpy.ops.preferences.addon_enable(module='bl_ext.user_default.mpfb')
from bl_ext.user_default.mpfb.services.humanservice import HumanService
from bl_ext.user_default.mpfb.services.targetservice import TargetService
def human(gender=1., age=.42, muscle=.55, weight=.45, height=.55, asian=1., clothes=(), hair=None, skin="young_asian_male", sub=0):
    m = TargetService.get_default_macro_info_dict()
    m.update(gender=gender, age=age, muscle=muscle, weight=weight, height=height, proportions=.6)
    m["race"] = dict(asian=asian, caucasian=(1-asian)/2, african=(1-asian)/2)
    b = HumanService.create_human(macro_detail_dict=m)
    rig = HumanService.add_builtin_rig(b, "game_engine")
    HumanService.set_character_skin(f"{A}/skins/{skin}/{skin}.mhmat", b, skin_type="GAMEENGINE")
    obs = [b]
    for kind, n in [("Clothes",c) for c in clothes]+([("Hair",hair)] if hair else []):
        d = f"{A}/{'hair' if kind=='Hair' else 'clothes'}/{n}/{n}.mhclo"
        obs.append(HumanService.add_mhclo_asset(d, b, asset_type=kind, subdiv_levels=0, material_type="GAMEENGINE"))
    obs.append(HumanService.add_mhclo_asset(f"{A}/eyes/low-poly/low-poly.mhclo", b, asset_type="Eyes", subdiv_levels=0, material_type="GAMEENGINE"))
    return b, rig, [o for o in obs if o]
def freeze(o, keep=("ARMATURE",)):
    """Apply shape keys and every modifier except the armature."""
    bpy.context.view_layer.objects.active = o
    for x in bpy.context.selected_objects: x.select_set(False)
    o.select_set(True)
    if o.data.shape_keys:
        bpy.ops.object.shape_key_add(from_mix=True)
        bpy.ops.object.shape_key_remove(all=False) if False else None
        ks = o.data.shape_keys.key_blocks; mix = [v.co.copy() for v in ks[-1].data]
        o.shape_key_clear()
        for v, c in zip(o.data.vertices, mix): v.co = c
    for m in list(o.modifiers):
        if m.type not in keep:
            try: bpy.ops.object.modifier_apply(modifier=m.name)
            except Exception as e: print("mod", o.name, m.name, e); o.modifiers.remove(m)
