"""Create new test files in an empty directory. Only use in a factory startup."""
import bpy
import sys
from pathlib import Path
from mathutils import Vector

out, *opts = sys.argv[sys.argv.index('--')+1:]
out = Path(out).resolve()
out.mkdir(parents=True, exist_ok=False)
if bpy.data.filepath or not bpy.app.background:
    raise RuntimeError('use a new background process')
bpy.ops.wm.read_factory_settings(use_empty=True)
s = bpy.context.scene
s.unit_settings.system = 'METRIC'
s.world = bpy.data.worlds.new('Sky')
s.world.color = (.14,.2,.29)


def block(name, center, size, color):
    bpy.ops.mesh.primitive_cube_add(size=1, location=center)
    o = bpy.context.object
    o.name = name
    o.dimensions = size
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    if bpy.app.version < (5,0,0):
        mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*color, 1)
    o.data.materials.append(mat)
    bevel = o.modifiers.new('Edge', 'BEVEL')
    bevel.width = .009
    bevel.segments = 3
    return o


block('Floor',(0,.5,-.1),(4,5,.2),(.18,.24,.32))
west = block('West',(-1.525,0,1.2),(.95,.8,2.4),(.09,.42,.5))
east = block('East',(1.525,0,1.2),(.95,.8,2.4),(.98,.36,.08))
block('Lintel',(0,0,2.55),(4,.8,.3),(.57,.67,.79))
bpy.ops.object.camera_add(location=(5,-9,5.1))
s.camera = bpy.context.object
s.camera.rotation_euler = (Vector((0,.25,1.1))-s.camera.location).to_track_quat('-Z','Y').to_euler()
s.camera.data.type = 'ORTHO'
s.camera.data.ortho_scale = 7.35
for point, power in [((-3,-4,6),650),((2,3,5),450)]:
    bpy.ops.object.light_add(type='AREA',location=point)
    light = bpy.context.object
    light.data.energy = power
    light.data.size = 4
    light.rotation_euler = (-light.location).to_track_quat('-Z','Y').to_euler()
s.render.engine='CYCLES'
s.cycles.samples=20
s.render.resolution_x, s.render.resolution_y = 1000,750
s.render.resolution_percentage=100
s.render.image_settings.file_format='PNG'
s.render.use_stamp=False
bpy.context.preferences.filepaths.save_version=0


def save(name):
    bpy.ops.wm.save_as_mainfile(filepath=str(out/(name+'.blend')))


if '--fbx' in opts:
    bpy.ops.export_scene.fbx(filepath=str(out/'gate.fbx'), object_types={'MESH'},
                             axis_forward='-Z', axis_up='Y', bake_anim=False,
                             apply_unit_scale=True, apply_scale_options='FBX_SCALE_UNITS')
s.render.use_stamp_filename = False
save('gate')
if '--render' in opts:
    s.render.filepath=str(out/'gate.png')
    bpy.ops.render.render(write_still=True)
for obj, sign in [(west,1),(east,-1)]:
    obj.location.x += sign*.03
    obj.dimensions.x += .06
    bpy.context.view_layer.update()
save('narrow')
west.location.x, east.location.x = -1.525, 1.525
west.dimensions.x = east.dimensions.x = .95
bpy.context.view_layer.update()
block('Crate',(0,0,.35),(.6,.6,.7),(.75,.16,.1))
save('extra')
