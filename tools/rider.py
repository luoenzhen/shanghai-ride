import sys; sys.path.insert(0, ".")
from mh import *
b, rig, obs = human(clothes=("male_casualsuit05","shoes06"), hair="short04", muscle=.6, weight=.45, height=.6)
print("BONES", [(x.name, [round(v,3) for v in rig.matrix_world@x.head_local], [round(v,3) for v in rig.matrix_world@x.tail_local]) for x in rig.data.bones if not any(k in x.name for k in ("index","middle","ring","pinky","thumb"))])
for o in obs:
    freeze(o); print(o.name, len(o.data.vertices), [m.type for m in o.modifiers], [(m.name,[n.image.name for n in m.node_tree.nodes if n.type=='TEX_IMAGE' and n.image]) for m in o.data.materials if m], o.location[:], o.scale[:])
bpy.ops.wm.save_as_mainfile(filepath="/home/claude/w/rider.blend")
