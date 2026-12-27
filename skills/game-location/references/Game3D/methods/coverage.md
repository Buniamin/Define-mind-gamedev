# A05. Checking coverage and proving clearance with bounds

**Working reference.** Apply these methods when the result depends on the relationship in question. Use the relevant evidence without adding a report to every pass. The examples are synthetic. They establish no acceptance decision for a particular scene.

## 1. Identity and coverage

- Distinguish the asset definition and logical part ID, the placed instance, source and revision, and the binding in the application. In an assembly or federated model, each test key must distinguish physical placements. Store the mapping across revisions separately. The same ID can occur in two files. Also distinguish evaluated instances from multiple meshes belonging to one placement.
- Establish expected set E from the saved scene within the specified scope and state, independently of the generator's list. Obtain the set actually processed Q and explicit exclusions X with reasons. Compare identities as well as counts |E| and |Q|. For a pair rule, identify both sets or roles and required pairs P. Account for tested pairs, conservatively excluded pairs with a valid bound and pairs expressly allowed by the specification. Failures, missing geometry and unknown selections remain unverified. You can avoid enumerating the Cartesian product if you can justify completeness of the rules and pruning.
- Retain raw evidence keys (rule, both instance identities, state and zone) separately from the summary and human decision. Equal counts can conceal substituted IDs. A stale or truncated run, disappearing source or changed selector cannot establish that a previous clash is fixed.

Consider cubes with side length 2 mm and centers A:X = 0, A:Y = 1, B:X = 100. Compare {A:X, B:X} with {A:Y}. Indexing by X alone lets the last source replace the first, giving zero or one intersection depending on order. The key (source, instance) always gives one. Adding B:Y = 101 produces two independent X–Y findings. Preserve their members when grouping. A small indexing model verified this example. No external engine ran. See [IfcClash PR #9057](https://github.com/IfcOpenShell/IfcOpenShell/pull/9057/files) (open when the source was written), the [IFC-Lite STEP adapter and tests](https://github.com/LTplus-AG/ifc-lite/blob/b23adfa/packages/clash/src/adapters/step.test.ts#L898-L939), [revision coverage](https://github.com/LTplus-AG/ifc-lite/blob/b23adfa/packages/clash/src/revision.ts) and [identity](https://github.com/LTplus-AG/ifc-lite/blob/b23adfa/packages/sdk/src/review/clash-identity.ts).

## 2. Interfaces and changes

Restoring a link to an instance differs from recovering its face or edge. After topology changes, check for exactly one match by role, local oriented geometry and tolerance. With no match or multiple matches, report UNKNOWN even if the file opens. See [FreeCAD on reference and dependency repair](https://github.com/FreeCAD/FreeCAD/blob/main/contrib/guidelines/documents-and-geometry.md#treat-reference-repair-separately-from-dependency-repair).

A locally unchanged child can move with its parent. A local edit can also compensate for an ancestor's motion. Never assign an identity matrix to an unknown world registration. Compare shape, local edits, inherited motion, world pose and external dependencies to the extent needed. See [ifcdiff placement fallback](https://github.com/aec-platform/ifcdiff/blob/bd77dbae4599e392419decac86e6fdf5a2695fe3/ifcdiff/placement.py#L124-L149).

The [example of a shared allowance](../example/issue.md) illustrates why both sides matter. Even if both old boundaries pass, a new active object may divide the clear volume. Check the full required interval or volume, including elements beyond the edited set. Record the decision on the [interface form](../templates/interface.md).

## 3. When previous static clearance is sufficient

Match the same instances, original and new states, units, fully evaluated geometry and test region. Let d0 be a guaranteed lower bound on the earlier Euclidean clearance. Let e_A and e_B bound the directed deviations from new to old geometry. Let ε account for remaining error. By the triangle inequality,

```text
d1 ≥ max(0, d0 − e_A − e_B − ε)
```

If the remaining margin is insufficient, refine the pair. This result alone cannot establish collision.

For unchanged local geometry inside a box B and full affine transforms, use `e = max_{v∈corners(B)} ||M1v−M0v||`. Convexity of the norm gives a bound for all interior points. Remove any shared rigid isometry before evaluating the residual displacements. For shape changes, the required direction is `sup_{a∈A1} dist(a,A0)` from the new shape to the old. Proven containment A1 ⊂ A0 gives e = 0. [CGAL bounded-error Hausdorff distance](https://doc.cgal.org/latest/Polygon_mesh_processing/group__PMP__distance__grp.html) covers surface meshes with justified error. Establishing containment of occupied volumes requires separate evidence.

Check a 20 m part rotating by 0.03° about its end. The far end moves about 10.47 mm even though the origin stays put. Starting with 18 mm and requiring 10 mm, the remaining bound is insufficient. Trimming a strip without adding material preserves the earlier lower bound. A 12 mm projection toward the neighbor reduces an original 18 mm gap to 6 mm. These static arguments cover neither motion between states nor support, visibility or strength.

## 4. Continuous clearance

**Common moving rigid frame.** Let `X_A(t) = C(t)A(t)`, `X_B(t) = C(t)B(t)`, `C(t)x = Q(t)x + c(t)` and `QᵀQ = I`. Distances between synchronized point pairs are preserved. Minimize over time in the common frame, retaining only relative motion. Establish constant local shapes and relative poses from the motion law and evaluated constraints. Endpoints alone are insufficient. Scale changes and shear break the isometry. Check an interface with a stationary external body separately. See [Modern Robotics, §3.3.1](https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-3-1-homogeneous-transformation-matrices/).

**Directional bound.** For a fixed unit n, `g(t) = min_B(n·b) − max_A(n·a)` bounds distance from below when positive. For pure translations u and v from the initial state, `g(t) = g(0) + n·(v−u)`. A large tangential motion may therefore leave the margin intact. If `min_t g − ε` meets the requirement, stop. A weak bound leaves the result unresolved. For rotations and deformations, bound the support projections of the entire geometry. See [separating axes](https://www.geometrictools.com/Documentation/MethodOfSeparatingAxes.pdf).

Check two boxes with x intervals A = [−10, 0], B = [18, 28] and common y = [0, 100], z = [0, 10] mm. Translate A linearly, keeping B fixed. With u = (0, 25, 0) the bound is 18 mm. With u = (9, 25, 0) it is 9 mm. With u = (20, 125, 0) the x bound reaches −2 mm, yet the actual continuous minimum is 1.974881 mm > 0. In this last case the distance is `sqrt(max(0,18−20t)^2 + max(0,125t−100)^2)`. It reaches its minimum at `t = 2572/3205` and ends at 25 mm. A negative directional bound returns UNKNOWN. It cannot certify a collision.

**Arc and chord.** For one fixed hinge and |Δθ| ≤ π, let R bound the radii of all active points. Against a stationary obstacle, after suitable common reparameterization, `e = R(1 − cos(|Δθ|/2))` bounds deviation from the chord. Given a lower bound d_chord over the entire linear segment, `d_arc ≥ max(0, d_chord − e − ε)`. With two moving bodies, use the same fraction of time. For twice differentiable paths with a justified acceleration norm bound M, `e ≤ Mh²/8` over duration h. Add the two bounds. Split where the motion law changes and refine only unresolved intervals. See [Rigid IPC](https://ipc-sim.github.io/rigid-ipc/) and [Tight-Inclusion](https://github.com/Continuous-Collision-Detection/Tight-Inclusion). Always correct for the arc when using the chord. Two endpoint poses cannot supply an acceleration bound.
