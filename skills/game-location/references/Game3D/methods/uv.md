# A07. UV surface maps

**Working reference.** Apply the conditions and limits in each section.

Use this optional tool when a flat map makes it easier to draw, discuss or address surface regions. A routine roadbook, dimension check or object coordinate query rarely needs a UV map.

A UV layout links a 3D surface to planar coordinates `u, v`. **The UV coordinates in the model, the exported outline and the texture image are separate data.** Painting changes the artwork. Moving UVs changes where the surface samples that artwork. At a seam, a single 3D vertex can have different UV coordinates on adjacent faces. An island is a connected patch of the layout.

When combining surface work with a route, environmental effects or dimensions, choose [sequence A, B or C](combined.md) before editing. Each sequence explains how to pass data between steps and verify the result. The instructions below cover the map itself.

## When a UV map helps

| Task | Preferred use | Condition |
|---|---|---|
| Painted parts, lettering, facades and road markings | Art or texture on an existing surface | Legibility, orientation and resolution at viewing distance |
| Discussing a tunnel, cladding, cliff or hull | Map of materials, defects, work areas and proposals | Surface or patch ID, legend, revision and status of marks |
| Blending materials, dampness, dirt or vegetation | Surface distribution masks | Define values and how to use them. A mask alone cannot establish physical conditions |
| Baking game lighting | Dedicated lightmap UVs | Verified channel, no overlap and adequate padding |
| Placing signs, mounts or objects from a map | Controlling layout with explicit conversion to 3D | Unique surface, position, orientation, offset and checks of joints and collision |
| Terrain from a height image | Displacement control map if suitable | Units, zero, direction, displacement scale and verification of the changed geometry |

Use a plan for world placement, a section for depth and layers, and a UV map for information **on a surface**. A single sign may need only a local projection or decal. A long repeated material can reuse a tiled layout. Limit new unique layouts to the areas that need them.

## Seven steps to make and use a map

### 1. Define purpose and ownership

Name the surface, source file and revision, and intended outcome. It may be art, a discussion aid, a control mask or a lightmap. Assign ownership of geometry, UV bindings and map content. Separate proposed marks from accepted decisions and observations. Declare the role of a working SVG using the [drawing rules](10.md).

### 2. Select geometry and preserve existing bindings

Inspect the current UV channels and materials. If needed, create another UV map for the new purpose. Check dependent textures before overwriting an active layout. Record whether the map refers to the source mesh or evaluated modifier output. Account for object and instance scale where pixels per meter matter. Apply transforms or modifiers only as needed, considering animation, relationships and export.

### 3. Select regions, seams and an unwrap method

Use planar projection for a flat panel, cylindrical projection for a simple pipe and a seam-based unwrap for a complex shape. Place seams to reduce significant distortion and make artwork easier to align. Split branches and awkward transitions into several maps or islands as needed.

In Blender, select the relevant faces in **Edit Mode**. For a seam-based unwrap select edges and use **Edge → Mark Seam**, then choose the appropriate **UV → Unwrap** command. Marking a seam leaves the 3D mesh connected. Unwrapping again changes the selected faces' existing UVs. Check version-specific commands for [seams](https://docs.blender.org/manual/en/5.2/modeling/meshes/uv/unwrapping/seams.html) and [unwrap methods](https://docs.blender.org/manual/en/5.0/modeling/meshes/editing/uv.html).

### 4. Inspect distortion and allocate detail

Apply a test grid with numbers and asymmetric arrows. Look for stretching, mirroring and rotation. In Blender use [Display Stretch](https://docs.blender.org/manual/uk/4.5/editors/uv/overlays.html) for angles or area as an additional check. Correct distortion where it interferes with the task.

Give lettering and important areas sufficient image space. Pixel density can vary. Neither a regular-looking grid nor an indicator color establishes dimensional accuracy. UV maps generally cannot preserve lengths, angles and areas simultaneously. Measure in 3D or use a declared, independently checked metric parameterization.

### 5. Place islands for their intended use

Pack texture islands while preserving necessary detail and padding. Overlap and mirroring can reuse artwork intentionally. They make unique marks ambiguous. Editing a shared pixel affects every face that samples it. For a unique inscription, separate UVs or use a distinct material, decal or another tested separation method. A document ID alone cannot isolate the pixel. Check even a single island for overlapping faces and zero-area UV regions.

Where axes have physical meaning, preserve orientation, origin and scale. When rotating or scaling islands for packing, keep the transform between working coordinates and the atlas. Choose padding for resolution, filtering, mipmaps and bake settings. Verify support in the target and exporter before using coordinates outside `[0,1]`, tiling or UDIM.

Lightmaps have their own requirements, even when the material allows UV overlap. In Unity 6.0, baked lighting UVs use `Mesh.uv2` (also called `UV1`). The importer can generate them. After import, check the channel, overlap and padding in the target scene. See [generating lightmap UVs](https://docs.unity3d.com/6000.0/Documentation/Manual/LightingGiUvs-GeneratingLightmappingUVs.html) and [troubleshooting light leaks](https://docs.unity.com/en-us/engine/6000.0/manual/lighting-overview/direct-and-indirect-lighting/lightmapping/baking-before-runtime/troubleshooting/progressive-lightmapper-uvoverlap).

### 6. Export a base and edit it

In Blender, **UV Editor → UV → Export UV Layout** can save the outline as SVG or PNG. Check selected faces, tile range and use of the modified mesh. Availability and options vary by version. See [UV Layout](https://docs.blender.org/manual/id/5.0/addons/import_export/mesh_uv_layout.html).

In a working SVG, put the base outline, labels and editable marks in separate layers or groups. Retain the canvas size, `viewBox`, origin, axis directions and UV ↔ image transform. Vertical direction may differ between UV and SVG or image space. Check reference marks. Update the transform if you crop or stretch the base. Include any rotation, scaling, offset or repetition introduced by the material in the full image-to-surface mapping.

For a texture, export the art in a supported format, connect the right UV channel and either save the image separately or pack it into the project. An SVG needs an explicit conversion or connection to serve as texture or 3D geometry.

For a controlling layout, determine the meaning of the change first, then update the source that owns it. “Move the sign 0.5 m along the surface” needs an explicit metric mapping. Normal and bump maps change apparent lighting. Moving actual geometry requires displacement or another geometry operation, followed by checks of dimensions and collision.

### 7. Verify the result and preserve the mapping

Reopen the saved model and image. Inspect mark orientation, readability, important seams and island boundaries where the result is used. For Unity transfer check actual imported channels, material and applicable LODs. After UV edits, revisit dependent masks, baked maps and placed objects. Changes in topology, triangulation or unwrapping require a review of old bindings. Check the display even if export succeeded.

These checks suffice for artwork where applicable. For placement or changes in shape, also verify affected spatial relationships with the [edit cycle](04.md). UV use alone calls for no engineering limit calculations.

## Minimum record in documentation or companion JSON

Use the project's existing format and keep only necessary data.

- Purpose, owners and revisions of geometry, UVs and image.
- Object or surface ID, UV map name and destination channel.
- Patch or island ID and geometry mapping if the map addresses specific locations.
- UV to SVG or pixel transform, range and overlap policy.
- For physical quantities, units, origin, directions and calculation rule.
- For an edit, its intent, status, affected dependencies and check result.

A pair `(u,v)` can refer to several objects, islands or faces. For precise reverse mapping, identify a unique patch and a UV → surface rule. For example, select a nondegenerate UV triangle and interpolate its 3D vertices using barycentric coordinates. Face and triangle indices apply to a particular revision. Keep persistent IDs separately. At a seam specify the side or a rule for merging two representations of one point. Resolve multiple candidates before changing the model.

## Example of a tunnel map

For an unbranched section, let `s` be distance along a reference axis and `t` the fraction of the section perimeter measured from a marked seam. Set the origin, traversal direction, orientation of each section and interpolation between sections. For a segment of length `L` one simple map uses `u = s/L` and `v = t`. This is a chosen rule. An arbitrary Blender unwrap need not follow it. The mark “`s = 12 m`, left wall” becomes precise only when paired with a value of `t` or another wall reference.

Use this map to coordinate materials, signs, mounts and damp patches. The fraction `t` is dimensionless. On a curved tunnel a difference in `s` may differ from distance along the wall. When cross sections vary, transverse map scale changes. Give each branch its own patch and a link at the junction. The map complements the plan, sections and roadbook. Lining thickness and clearance through the volume require separate checks.
