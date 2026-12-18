"""Build a closed, two-sided pressboard blank. Run with Blender 4.3."""
from pathlib import Path
from math import cos, sin, pi
import bpy
import numpy as np

bpy.ops.wm.read_factory_settings(use_empty=True)
rng = np.random.default_rng(31)
size = 768
y, x = np.indices((size, size))
edge = np.minimum.reduce([x, y, size-1-x, size-1-y])
grain = rng.normal(0, 10, x.shape)
for _ in range(9500):
    row, col = rng.integers(0, size, 2)
    angle = rng.uniform(0, pi)
    length = np.arange(rng.integers(2, 15))
    grain[(row+length*sin(angle)).astype(int)%size,
          (col+length*cos(angle)).astype(int)%size] += rng.normal(0, 33)
# Scuffed pale rim over darker, compressed edges.
grain += 34*np.exp(-edge/4) - 22*np.exp(-edge/20)
grain += rng.normal(0, 24, x.shape)*np.exp(-edge/14)
rgba = np.ones((size, size, 4), dtype='f')
rgba[:, :, :3] = np.clip((grain[:, :, None]+[226,188,136])/255, 0, 1)
paper = bpy.data.images.new('Recycled kraft', size, size)
paper.pixels.foreach_set(rgba.ravel())
paper.pack()

vertices, faces = [], []
# Four rings form a rolled lip on either side of the cut edge.
for depth, inset in [(-.012,.006),(-.007,0),(.007,0),(.012,.006)]:
    for corner in range(4):
        for step in range(10):
            a = (corner+step/9)*pi/2
            r = .085-inset+rng.uniform(-.001,.001)
            vertices.append(((.915 if corner in (0,3) else -.915)+r*cos(a),
                             (.915 if corner < 2 else -.915)+r*sin(a), depth))
n = 40
faces.extend([tuple(reversed(range(n))), tuple(range(3*n,4*n))])
for ring in range(3):
    for i in range(n):
        a, b = ring*n+i, ring*n+(i+1)%n
        faces.append((a,b,b+n,a+n))
mesh = bpy.data.meshes.new('Level 1')
mesh.from_pydata(vertices, [], faces)
obj = bpy.data.objects.new('Nomad pressboard', mesh)
bpy.context.collection.objects.link(obj)
uv = mesh.uv_layers.new()
for loop in mesh.loops:
    u, v, _ = vertices[loop.vertex_index]
    uv.data[loop.index].uv = ((1+u)/2,(1+v)/2)
for name, tint in [('Kraft', 1), ('Cut', .38)]:
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    shader = nodes['Principled BSDF']
    shader.inputs['Roughness'].default_value = .94
    if name == 'Kraft':
        tex = nodes.new('ShaderNodeTexImage')
        tex.image = paper
        mat.node_tree.links.new(tex.outputs['Color'], shader.inputs['Base Color'])
    else:
        shader.inputs['Base Color'].default_value = (tint,.18,.06,1)
    mesh.materials.append(mat)
for face in mesh.polygons:
    face.material_index = int(face.index >= 2)
out = Path(__file__).resolve().parents[1]/'preview'/'card.glb'
bpy.ops.export_scene.gltf(filepath=str(out), export_format='GLB', export_yup=False,
                          export_image_format='JPEG', export_jpeg_quality=88)
