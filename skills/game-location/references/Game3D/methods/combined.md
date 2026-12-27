# A08. Combining methods A, B and C

**Working reference.** Conditions and limitations appear with each method.

When a decision depends on several representations, read the relevant sequence before editing. Move to another method when you need specific data or a check. Reuse suitable existing documents.

| Task | Sequence |
|---|---|
| Match an object or surface mark to a position along a route | **A** · plan or roadbook → section → surface map → implementation and check |
| Use a surface region to define an environmental effect | **B** · boundary → environment → event → in-game test |
| Obtain precise positions, spacing, fit or clearance from a layout | **C** · skeleton and datums → dimensional relationship → map → geometry → measurement |

Use UVs only when a surface map helps. One anchor may be enough for a single attachment and a roadbook may settle a route choice. A purely graphic change can skip loads and dimensional tolerances. If you need two sequences, connect them at the shared ID and a specific step's output. Skip unrelated steps. If none fits, make a similarly short sequence using the inputs, transitions, owners and verification described below.

## How to move between representations

Before acting, put **decision → selected methods → owner of the property to change → expected check** in the current work plan. One line will do. “Move the sign. Use the roadbook, section, UVs and 3D model. The placement table owns position. Check the new attachment and visibility on approach.”

1. Find one entity ID across the necessary representations and compare revisions. Assign authority by property. The table can own position, the model the actual surface and an image the artwork. Values elsewhere are derived views.
2. For each transition, identify the previous output and how to use it. A route station selects a section. A patch and coordinates locate a surface point. A wetted region selects analysis faces. Check units, frame, model state and uniqueness of the mapping.
3. Translate the user's suggestion into a specific change to the owning source. Once accepted within the available authority, update its dependents within scope. In planning mode leave implementation pending. Discussion of an SVG alone gives no permission to edit the scene.
4. Verify the result where it is used. Matching sheets from one source demonstrate internal consistency. Independent checks of geometry and physical inputs require separate evidence.

If a critical input is missing, revisions conflict or a mapping is ambiguous, suspend that transition. Preserve finished work, name the missing data and continue independent tasks. Avoid choosing coordinates or physical effects merely to make views look alike. After a manual edit, [reconcile actual state](04.md) first. Identify the source that now owns the accepted change and recalculate dependencies.

## A. Plan, roadbook, section, UV and 3D verification

**Use this for** a sign, mounting, finish or other mark that needs a specific position along a route and on its surface.

**Inputs** include the object and route segment IDs, current alignment and stationing, surface and model revision, intent of the edit and a visibility or placement criterion.

1. **Locate it on the plan or roadbook.** Identify branch, travel direction, starting point and station along the axis. Distinguish station from a world coordinate and distance along a wall. Select the section and observation or approach point. Reuse the existing graph for a known route.
2. **Refine placement in section.** Identify the wall or surface, side, elevation datum and offset. For a solid object account for size and intrusion into the passage. Return a sufficient spatial reference or name the missing coordinate. After moving the object, take a section at the new station.
3. **Show the attachment on the surface map.** When UVs help discussion, follow the [mapping guide](uv.md). Carry the ID through the declared surface ↔ UV region ↔ SVG mapping. Preserve the side of a seam and check for coincident coordinates. A change in meters starts with physical placement. A pixel shift needs a metric rule to define such a change.
4. **Update the source and implement.** Distinguish a change to artwork from moving the object. For artwork update the image or material. For a move update position, orientation and offset in the placement source, then the implementation. Update the corresponding plan, section and roadbook marks.
5. **Check the implementation.** Read saved position and dimensions and compare them with the accepted reference. Inspect a sign from the specified approach. For a projection, inspect the affected passage. After transfer check UVs, material, position and affected colliders or LODs in the target environment.
6. **Close the transition.** Record the result and revisions or identify the pending stage. An approved SVG leaves in-game visibility untested.

**Example.** “Move the sign 1 m farther along the route, keeping its height above the local floor.” Change the station. Recompute the wall point, elevation and orientation in the new section. Update the UV mark last. On a curve, adding 1 m to world X would give a different result.

## B. The extent of an environmental effect in play

Suppose a tunnel floods after a pump stops. Establish who owns water level and when the event occurs. Define the surface effect, slowdown region and availability of the exit separately.

1. Record the elevation frame, scenario and flooded volume limits. Mark isolated cavities in section. Water level alone cannot establish connectivity.
2. Represent an unloaded neighbor through [boundary conditions](09.md). Decide what happens on return.
3. Derive the dampness mask, trigger and access change from shared state. The texture alone cannot control movement.
4. Test crossing the boundary both ways, the upper level above water and the pocket behind a closed door. After reload compare sound, appearance, physics and access with their pre-unload state. Record test positions and times.

## C. Geometric skeleton, dimension chain and surface layout

**Use this for** holes, mounts or modules discussed on a map that need to meet physical distances, fits or clearances.

**Inputs** include element IDs, reference points or axes, datums and assembly state, a definition of the required distance and any dimensional and precision requirements.

1. **Choose physical datums.** Mark axes, supports and surface on the skeleton or section. Define the distance as straight-line center spacing, a projection, distance along an axis or a surface path. Match each label to a model ID. An arbitrary UV layout cannot supply physical distances directly.
2. **Express the controlling relationship.** Use the [dimension chain method](chain.md) to express the required position or gap in terms of controlling dimensions, directions and states. A simple layout may need only nominal dimensions. Add tolerances and measurement uncertainty when they affect the decision. Leave missing values open.
3. **Predict the outcome.** Calculate new points, orientations and affected dimensions. Preserve the specified invariants, such as one fixed bracket and a center distance. If several positions are possible, describe the remaining freedom. Never let the convenience of the UV layout silently settle it.
4. **Map the points.** Show the calculated positions and IDs through the verified surface mapping. When a user moves an SVG mark, interpret it as a proposal to change the controlling dimension or coordinate. Check constraints and update the owning source. Keep skeleton, map and scene linked through that source.
5. **Implement and measure.** Apply the accepted changes to the authorized model. Read the actual centers, orientations, dimensions and clearances in the declared frame. Compare measurements with the requirement or prediction. Recomputing the source table cannot measure the holes created. For an actual hole, check the cut geometry using the [edit cycle](04.md).
6. **Synchronize dependencies.** Save the final dimensional relationships, refresh affected sheets and maps and verify new UV bindings if topology changed. Confirmation of nominal placement says nothing about strength, manufacturing tolerances or the quality of a physical product.

**Example.** Two brackets on a curved wall need a specified distance between centers. Equal station or UV intervals may give the wrong distance. Solve for the 3D centers with the required wall attachment, plot the result and measure the implemented objects.

## What to leave for the next pass

Add one short record to the existing note or companion file.

```text
ID and decision → changed property owners and revisions
Selected sequence → inputs and outputs at significant transitions
Verification → result, basis and applicability
Pending → specific transition, missing input or target check
```

“Plan approved. UVs updated. Import and scene review pending.” This can be a complete and accurate status for the assigned scope. Claim verification of the whole chain only after completing the transitions relevant to that claim.
