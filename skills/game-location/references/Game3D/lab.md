# Lab · calibrating an opening

Catch an incorrect axis, a missing post, two authors spending the same clearance margin or an obstacle before work begins on the game scene. Use Python 3.9+ with the standard library and Blender with FBX support for scene generation. Run these commands in a writable copy of Game3D, such as the Guide directory in a new project. Use fresh output names for every run.

## 1. Compare the design with a measurement

The [drawing and specification](example/issue.md) set out the design intent. The teal West post and orange East post have different IDs. The floor extends 3 m ahead and 2 m behind the origin. That asymmetry exposes a reversal that a symmetric frame alone would hide.

![Illustrative preview of the test scene in Blender](visual/gate.webp)

This compressed render is an overview, not a dimensional measurement. The drawing and numeric reports establish the criteria and results.

```sh
python3 tools/check.py example/gate.json example/observed.json
python3 -B tools/board.py example/board.json
```

The first command recomputes the result from a saved measurement. The second checks the planned assignments. Expect PASS with about 2.10 m width and 2.40 m height, followed by E and W as eligible jobs. Keep the unrounded numbers in the full report.

## 2. Build, save and measure again

Set BLENDER to the executable. If a launcher cannot find the bundled Python interpreter, use the full path to the executable in the application bundle. These are sh commands. Choose an unused folder name for run01. To run all four checks automatically, set BLENDER and skip to the last command in this section.

```sh
BLENDER=blender
"$BLENDER" -b --factory-startup --python-exit-code 2 -P tools/fixture.py -- run01 --render --fbx
"$BLENDER" -b --factory-startup --disable-autoexec run01/gate.blend --python-exit-code 2 -P tools/observe.py -- GATE-01 R1 run01/gate.json
python3 tools/check.py example/gate.json run01/gate.json
```

The [generator](tools/fixture.py) runs in a new background process. It produces three files, with optional render and FBX outputs. The [measurement script](tools/observe.py) reads world-space vertices after modifiers in the active view layer. The scene uses meters at unit scale 1. Object names serve as unique IDs only in this test. Inspect instances and unsupported objects separately. Compare the inventory against the assignment, including hidden items.

For each negative case, replace **both** occurrences of gate in the observer's run01 paths with narrow or extra. Pass the new report to the checker and keep the original requirements file. The [checker](tools/check.py) returns 0 on success, 1 for a failed check and 2 for invalid input. Discard old results if generation or measurement fails.

| Saved file | Change | Expected outcome |
|---|---|---|
| gate.blend | Original opening | PASS for dimensions |
| narrow.blend | Both posts extend inward by 60 mm | FAIL at about 1.98 m wide. Both allowances exceeded |
| extra.blend | Crate in the original opening | FAIL for an extra ID and possible intrusion |
| roundtrip.blend | FBX export and reimport during the test | PASS for dimensions in Blender |

```sh
python3 -B tests/blender.py "$BLENDER"
```

The test uses a temporary directory and checks the expected failures too. The supplied [FBX](example/gate.fbx) is ready for the [Unity check](unity.md).

## 3. Limits

The specification covers four axis-aligned objects. In `boxes`, the first and second triples give the minimum and maximum corners of the world-space axis-aligned bounding box (AABB). Coordinates follow Blender X, Y, Z. The minimum width and height are strict. The individual allowances use a numerical tolerance of 0.0000001 m. The checks cover dimensions, vertical contact between boundaries and coverage of the required depth. An inventory error blocks acceptance even when the width is sufficient.

Floor holes, different shapes with the same bounds, normals, textures and player behavior need separate tests. Overlapping AABBs indicate a possible intersection. Exact contact requires more evidence. The operator supplies the ID and revision. The script cannot establish the file's origin. Keep the report with an immutable delivery. For another interface, adapt the relationships, samples and negative cases in both adapters. Renaming the JSON alone will not do this.
