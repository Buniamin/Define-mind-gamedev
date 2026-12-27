# Verification of edition 1.0 RC1

These tests cover the GATE-01 R1 training scene. Run the commands from a working copy of Game3D. The second command needs Blender with FBX support. You can replace `blender` with the path to the executable.

```sh
python3 -B tests/test_kit.py
python3 -B tests/blender.py blender
```

| Area | Scope | Status |
|---|---|---|
| [Python tests](tests/test_kit.py) | Opening data, missing or extra items, coordinates, register, templates, links and drawing | 30 tests passed with Python 3.9.6 |
| [Blender](tests/blender.py) | Save, reopen, evaluated geometry and FBX | Blender 5.3.1. Both the original opening and the reimport passed |
| Negative cases | Narrowing to 1.98 m and a crate at 2.10 m width | Both rejected for the expected reasons |
| Coordination | 200 independent records and one reviewer | Plan checked. Concurrent workers were outside the test |
| Unity | C# syntax parsed with tree-sitter and synthetic JSON with two layers | Editor compilation, physics, engine import and Play Mode still need testing |
| Game | Target build, hardware, saves, controls and performance | Outside this edition's tests |

For any discrepancy, record the version, source file, smallest example, expected value and actual value. Identify the section that owns the rule and the test that covers it. Keep conclusions about the training scene separate from claims about your project.
