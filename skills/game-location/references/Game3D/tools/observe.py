"""Run with Blender in background on a saved static fixture."""
import bpy
import json
import sys
from pathlib import Path

gate, revision, dest = sys.argv[sys.argv.index('--')+1:]
scene = bpy.context.scene
if not bpy.data.filepath or bpy.data.is_dirty:
    raise ValueError('Open a saved file')
dg = bpy.context.evaluated_depsgraph_get()
items, issues = [], []
if scene.unit_settings.system != 'METRIC' or scene.unit_settings.scale_length != 1:
    issues.append('expected metric scale 1')
seen = set()
for inst in dg.object_instances:
    obj = inst.object
    if inst.is_instance:
        issues.append('unsupported instance ' + obj.name)
        continue
    if obj.type in ('LIGHT','CAMERA','EMPTY'):
        continue
    if obj.type != 'MESH':
        issues.append('unsupported ' + obj.name)
        continue
    seen.add(obj.name)
    mesh = obj.to_mesh()
    try:
        if not mesh.polygons:
            issues.append('empty mesh ' + obj.name)
            continue
        pos = [inst.matrix_world @ v.co for v in mesh.vertices]
        items.append(dict(name=obj.name, kind='mesh',
                          lo=[min(v) for v in zip(*pos)], hi=[max(v) for v in zip(*pos)]))
    finally:
        obj.to_mesh_clear()
for obj in scene.objects:
    if obj.type not in ('LIGHT','CAMERA','EMPTY') and (obj.name not in seen or obj.hide_render):
        issues.append('excluded or hidden ' + obj.name)
with open(dest, 'x', encoding='utf-8') as f:
    json.dump(dict(id=gate, revision=revision, frame='BLENDER', unit='m',
                   source=Path(bpy.data.filepath).name, items=items, issues=issues),
              f, allow_nan=False, indent=2)
