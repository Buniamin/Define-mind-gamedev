# Unity 6 · from calibration to a build

Use a separate test copy. Record the editor version, render pipeline, input system and target platform. Start with a clean Console. Log compilation errors and missing dependencies before importing anything.

## 1. Control test without an import

1. Copy [GateAudit.cs](tools/GateAudit.cs) into `Assets/Editor` in the test project and let it compile. This is an editor tool.
2. Create one empty scene with no objects. In Edit Mode, choose **Tools → Game3D → Create gate in empty scene**. Save it under a new name, close it and reopen it.
3. Choose **Tools → Game3D → Observe saved gate**. Select a new JSON file outside Assets. If that name already exists, choose another. Check the Console even if you see a report.
4. From Game3D run `python3 tools/check.py example/gate.json unity.json` with the actual report path. For each ID, the mesh and solid bounds must agree within `coordinate_tolerance` on every coordinate. Require both series, nine probes, no C# errors and exit code 0. This isolates the Unity test from FBX conversion.
5. In a copy, extend only the West BoxCollider into the opening. Save and measure again. Expect a solid failure with an unchanged mesh. In a second test make East a trigger. Expect a physics representation error. Remove the test copies from the release scene list.

## 2. Transfer test

Import [gate.fbx](example/gate.fbx) separately. Keep meters in the source. Record Scale Factor, Convert Units, Bake Axis Conversion and the normal settings. Disable automatic collider generation for the test. Place a model instance at the origin of a fresh empty scene without additional scaling. Save it as a prefab variant or wrapper that retains the import link.

| Check | Blender XYZ, m | Unity XYZ, m |
|---|---|---|
| Origin on floor | 0, 0, 0 | 0, 0, 0 |
| Lower inside corner of West at entry | −1.05, −0.40, 0 | −1.05, 0, −0.40 |
| East face at exit, top | 1.05, 0.40, 2.40 | 1.05, 2.40, 0.40 |
| Far edge of floor | 0, 3, 0 | 0, 0, 3 |

These are intersections of design planes. A bevel may remove the physical vertex. This fixture expects (X, Z, Y) in Unity world axes. Use the longer end of the floor and the post names to check direction. If they disagree, inspect the root and importer transforms. Correct the transform in one place, preserve the original and repeat the transfer. Keep the acceptance threshold fixed.

Add one BoxCollider to each of the four objects with a MeshRenderer. Fit the local center and size to that mesh. A single box around the whole frame would block the opening. Save, reopen and repeat steps 3–4 with a new report. After reimporting, also compare face orientation, materials, UVs, pivots and references.

## 3. What the tool runs

The tool traverses roots and descendants in one saved scene, including inactive objects. It checks component pairs, unique geometry names and missing scripts. It records [Renderer bounds](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Renderer-bounds.html) and [Collider bounds](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider-bounds.html). After [synchronizing physics](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Physics.SyncTransforms.html), it casts a [ray toward the floor](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Physics.Raycast.html) and runs a [capsule check](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Physics.CheckCapsule.html) at X = 0, from Z = −1 to +1 m in 0.25 m increments. The radius is 0.35 m, height 1.80 m and bottom clearance 0.02 m above the floor. It checks all layers and ignores triggers. These are static samples. Test the actual controller layers, slopes, motion and the rest of the scene in Play Mode.

For batch mode, close the test project in the editor. Set UNITY and PROJECT to absolute paths to the executable and project. Use a writable copy of Game3D, a fresh report name and a valid Unity license.

```sh
export GATE_SCENE=Assets/Calibration.unity
export GATE_REPORT="$PWD/import01.json"
"$UNITY" -batchmode -nographics -quit -projectPath "$PROJECT" -executeMethod Game3D.Editor.GateAudit.Batch -logFile "$PWD/import01.log" &&
python3 tools/check.py example/gate.json "$GATE_REPORT"
```

Keep the log on failure. The first command can write diagnostic JSON and still return an error. Check the exit status.

## 4. From the test to the game

- **Assembly.** Create a separate game scene. Split a persistent root for input, state, UI and audio from loadable zones only if needed. One scene can serve a small room. Give each instance of a repeated prefab its own ID. Version import settings and `.meta` files with the source.
- **Player.** Specify the spawn, camera height, width, height, step, maximum slope and collision mask. In Physics, check the layer matrix for the player, world, door and triggers. Walk straight, diagonally, along each post and back. Test a head-height obstruction and the camera against a wall. Capture the player view and a side view with colliders at the same pose.
- **Navigation.** For NPCs, match the agent and surface to their dimensions. Bake again after the floor changes. Verify the full path both ways with the door open, no path when closed and an update on state change. Test the character's physical passage separately.
- **State.** The state owner sends the door event once. Test duplicate input, pause, leaving during motion and reload. At scene transitions the floor must be ready before control returns. Check for duplicate players, cameras, AudioListeners or handlers.
- **Perception.** Check baked lighting, UV seams, shadows, readability of interactive objects at different resolutions, disappearing landmarks across LOD boundaries and cue audibility with music off. Supply an alternative to the audio cue.
- **Delivery.** Select the target and scenes in [Build Profiles](https://docs.unity3d.com/6000.0/Documentation/Manual/build-profiles.html), with the startup scene first. Exclude test scenes. In a Development Build with the [Profiler](https://docs.unity3d.com/6000.0/Documentation/Manual/profiler-profiling-applications.html), record cold startup, the same route and repeated transitions. Record p95 and worst frame time, CPU, GPU where available, allocations and peak memory. Compare with the brief. Rebuild without debugging options, test the exact deliverable outside the editor and complete the [acceptance checklist](templates/release.md).
